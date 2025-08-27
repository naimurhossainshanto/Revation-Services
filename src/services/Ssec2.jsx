import React from 'react'
import MainCard from '../cardspart/MainCard'

const Ssec2 = () => {
  return (
    <div className='container mx-auto gap-10 grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1'>
          <MainCard
          imgUrl="https://estesroofingtx.com/wp-content/uploads/2023/11/roof-surface-of-the-house-roof-covering-on-a-private-house-.jpg"
          title="Residential Roofing"
          />
           <MainCard
          imgUrl="https://estesroofingtx.com/wp-content/uploads/2023/11/two-open-roof-windows-in-the-attic-visible-anthracite-ceramic-tiles-.jpg"
          title="Commercial Roofing"
          />
           <MainCard
          imgUrl="https://estesroofingtx.com/wp-content/uploads/2023/11/the-roof-of-the-independent-heating-system-pipe-house-heating-system-pipes.jpg"
          title="Construction"
          />
           <MainCard
          imgUrl="https://estesroofingtx.com/wp-content/uploads/2023/11/the-roof-is-covered-with-bituminous-shingles-of-brown-color-quality-roofing.jpg"
          title="Roof Repair"
          />
           <MainCard
          imgUrl="https://estesroofingtx.com/wp-content/uploads/2023/11/roof-and-gutters-cleaning.jpg"
          title="Gutter Repair"
          />
           <MainCard
          imgUrl="https://estesroofingtx.com/wp-content/uploads/2023/11/selective-focus-of-handyman-holding-hammer-while-repairing-roof-near-coworker.jpg"
          title="Roof Maintenance"
          />
    </div>
  )
}

export default Ssec2