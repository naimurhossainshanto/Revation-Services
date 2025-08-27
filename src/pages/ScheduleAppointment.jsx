import React, { useMemo, useState, useEffect } from "react";

/**
 * Utility helpers
 */
const pad = (n) => String(n).padStart(2, "0");

const toLocalDateInputValue = (d = new Date()) => {
  const year = d.getFullYear();
  const month = pad(d.getMonth() + 1);
  const day = pad(d.getDate());
  return `${year}-${month}-${day}`;
};

const sameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const parseTime = (timeStr) => {
  // "09:30" -> {h:9,m:30}
  const [h, m] = timeStr.split(":").map(Number);
  return { h, m };
};

const formatTimeDisplay = (dateObj) => {
  // 24h -> 12h AM/PM
  let h = dateObj.getHours();
  const m = dateObj.getMinutes();
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:${pad(m)} ${ampm}`;
};

const makeSlots = ({
  date, // JS Date (selected date)
  start = "09:00",
  end = "17:00",
  interval = 30,
}) => {
  const { h: sh, m: sm } = parseTime(start);
  const { h: eh, m: em } = parseTime(end);

  const startDate = new Date(date.getFullYear(), date.getMonth(), date.getDate(), sh, sm, 0, 0);
  const endDate = new Date(date.getFullYear(), date.getMonth(), date.getDate(), eh, em, 0, 0);

  const out = [];
  let cur = new Date(startDate);
  while (cur <= endDate) {
    out.push(new Date(cur));
    cur = new Date(cur.getTime() + interval * 60 * 1000);
  }
  return out;
};

/**
 * ScheduleAppointment component
 */
const ScheduleAppointment = ({
  services = ["General Consultation", "Site Visit", "Design Meeting", "Budget Review"],
  daysAhead = 14, // how many days user can pick from today
  workingHours = { start: "09:00", end: "17:00" },
  slotInterval = 30, // minutes
  bookedSlots = [], // array of ISO strings of already-booked exact datetimes
  onSubmit = (data) => console.log("Appointment:", data),
}) => {
  const today = useMemo(() => new Date(), []);
  const minDate = toLocalDateInputValue(today);
  const maxDate = useMemo(() => {
    const d = new Date(today);
    d.setDate(d.getDate() + daysAhead);
    return toLocalDateInputValue(d);
  }, [today, daysAhead]);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: services?.[0] || "",
    date: minDate,
    timeISO: "", // full ISO of selected slot
    notes: "",
  });

  // Generate slots when date changes
  const slots = useMemo(() => {
    const selected = new Date(form.date + "T00:00:00");
    const all = makeSlots({
      date: selected,
      start: workingHours.start,
      end: workingHours.end,
      interval: slotInterval,
    });

    // Disable past times if selected is today
    const now = new Date();
    const filtered = all.filter((t) => {
      if (sameDay(t, now)) return t.getTime() > now.getTime();
      return true;
    });

    return filtered;
  }, [form.date, workingHours.start, workingHours.end, slotInterval]);

  // Build a Set for quick check of booked slots
  const bookedSet = useMemo(() => new Set(bookedSlots), [bookedSlots]);

  // Reset time when date changes
  useEffect(() => {
    setForm((f) => ({ ...f, timeISO: "" }));
  }, [form.date]);

  const handleChange = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return alert("Please enter your name");
    if (!/^\+?\d{7,15}$/.test(form.phone.trim())) return alert("Please enter a valid phone number");
    if (!form.timeISO) return alert("Please select a time");

    const payload = {
      ...form,
      createdAt: new Date().toISOString(),
    };
    onSubmit(payload);
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-4">
      <div className="rounded-2xl shadow-lg p-5 bg-white">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">📅 Schedule Appointment</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Row: Name & Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex flex-col">
              <span className="text-sm font-medium mb-1">Your Name</span>
              <input
                type="text"
                className="border rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-black/20"
                placeholder="Full name"
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
              />
            </label>

            <label className="flex flex-col">
              <span className="text-sm font-medium mb-1">Phone Number</span>
              <input
                type="tel"
                className="border rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-black/20"
                placeholder="+8801XXXXXXXXX"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
              />
            </label>
          </div>

          {/* Row: Service */}
          <label className="flex flex-col">
            <span className="text-sm font-medium mb-1">Service</span>
            <select
              className="border rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-black/20"
              value={form.service}
              onChange={(e) => handleChange("service", e.target.value)}
            >
              {services.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </label>

          {/* Row: Date */}
          <label className="flex flex-col">
            <span className="text-sm font-medium mb-1">Date</span>
            <input
              type="date"
              className="border rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-black/20"
              min={minDate}
              max={maxDate}
              value={form.date}
              onChange={(e) => handleChange("date", e.target.value)}
            />
            <span className="text-xs text-gray-500 mt-1">
              {`You can select a date within the next ${daysAhead} days`}
            </span>
          </label>

          {/* Row: Time Slots */}
          <div>
            <span className="text-sm font-medium mb-2 block">Select a Time</span>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {slots.length === 0 && (
                <div className="text-sm text-gray-500">No available slots for this date</div>
              )}
              {slots.map((t) => {
                const iso = t.toISOString();
                const disabled = bookedSet.has(iso);
                const active = form.timeISO === iso;

                return (
                  <span
                    key={iso}
                    onClick={() => !disabled && handleChange("timeISO", iso)}
                    className={[
                      "px-3 py-2 rounded-xl border text-sm transition cursor-pointer select-none text-center",
                      disabled
                        ? "opacity-40 cursor-not-allowed"
                        : active
                        ? "border-black ring-2 ring-black/20"
                        : "hover:bg-black/5"
                    ].join(" ")}
                    title={disabled ? "Booked" : "Available"}
                  >
                    {formatTimeDisplay(t)}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Notes */}
          <label className="flex flex-col">
            <span className="text-sm font-medium mb-1">Notes (Optional)</span>
            <textarea
              rows={3}
              className="border rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-black/20"
              placeholder="Any special notes..."
              value={form.notes}
              onChange={(e) => handleChange("notes", e.target.value)}
            />
          </label>

          {/* Submit */}
          <div className="pt-2">
            <span
              role="button"
              tabIndex={0}
              onClick={handleSubmit}
              className="inline-block w-full md:w-auto px-5 py-2.5 rounded-2xl bg-black text-white font-semibold hover:scale-[1.01] active:scale-[0.99] transition cursor-pointer text-center select-none"
            >
              Confirm Appointment
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ScheduleAppointment;
