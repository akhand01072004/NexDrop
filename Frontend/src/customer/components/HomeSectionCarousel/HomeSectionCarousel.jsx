import React from 'react'
import HomeSectionCard from '../HomeSectionCard/HomeSectionCard';
import AliceCarousel from 'react-alice-carousel';

const HomeSectionCarousel = () => {
    const responsive = {
    0: { items: 1 },
    720: { items: 3 },
    1024: { items: 4 },
};

  const items = [1,1,1,1,1].map((item)=><HomeSectionCard/>)
  return (
    <div>
         <AliceCarousel
              mouseTracking
              items={items}
              autoPlay
              autoPlayInterval={3000}
              infinite
              disableButtonsControls
              disableDotsControls={false}
              responsive={responsive}
            />
    </div>
  )
}

export default HomeSectionCarousel