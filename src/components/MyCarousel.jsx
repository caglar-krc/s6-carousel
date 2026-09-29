import { useState } from 'react';
import { data } from '../data.js';
import {
  Carousel,
  CarouselItem,
  CarouselControl,
  CarouselIndicators,
  CarouselCaption,
} from 'reactstrap';

export default function MyCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const [transition, setTransition] = useState(false)


  const nextİndex = () => {
    if (transition) {
      return;
    }
    else {
      const newİndex = activeIndex === data.length - 1 ? 0 : activeIndex + 1
      setActiveIndex(newİndex)
    }
  }


  const previousİndex = () => {
    if (transition) {
      return;
    }
    else {
      const newindex = activeIndex === 0 ? data.length - 1 : activeIndex - 1;
      setActiveIndex(newindex)
    }
  }


  function fastİndex(item) {
    if (transition) {
      return;
    }
    else {
      setActiveIndex(item)
    }
  }

  const slider = []

  for (let i = 0; i < data.length; i++) {
    const item = data[i]
    slider.push(
      <CarouselItem
        onExiting={() => setTransition(true)}
        onExited={() => setTransition(false)}
        key={item.id}
      >

        <img src={item.src} alt={item.title} />
        <CarouselCaption captionText={item.text} captionHeader={item.title}>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </CarouselCaption>
      </CarouselItem>
    )
  }

  return (
    <div data-testid="myCarouselWrapper">
      <Carousel activeIndex={activeIndex} next={nextİndex} previous={previousİndex}>
        <CarouselIndicators
          items={data}
          activeIndex={activeIndex}
          onClickHandler={fastİndex}
        />

        {slider}

        <CarouselControl
          direction='next'
          directionText='next'
          onClickHandler={nextİndex}
        />
        <CarouselControl
          direction='prev'
          directionText='previous'
          onClickHandler={previousİndex}
        />
      </Carousel>
    </div>
  );
}
