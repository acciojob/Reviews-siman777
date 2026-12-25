import React, { useState } from 'react'
import Card from './Card';

const App = () => {
    const data = [
        {
            id: 1,
            name: 'susan smith',
            job: 'web developer',
            image:
                'https://res.cloudinary.com/diqqf3eq2/image/upload/v1586883334/person-1_rfzshl.jpg',
            text:
                "I'm baby meggings twee health goth +1. Bicycle rights tumeric chartreuse before they sold out chambray pop-up. Shaman humblebrag pickled coloring book salvia hoodie, cold-pressed four dollar toast everyday carry",
        },
        {
            id: 2,
            name: 'anna johnson',
            job: 'web designer',
            image:
                'https://res.cloudinary.com/diqqf3eq2/image/upload/v1586883409/person-2_np9x5l.jpg',
            text:
                'Helvetica artisan kinfolk thundercats lumbersexual blue bottle. Disrupt glossier gastropub deep v vice franzen hell of brooklyn twee enamel pin fashion axe.photo booth jean shorts artisan narwhal.',
        },
        {
            id: 3,
            name: 'peter jones',
            job: 'intern',
            image:
                'https://res.cloudinary.com/diqqf3eq2/image/upload/v1586883417/person-3_ipa0mj.jpg',
            text:
                'Sriracha literally flexitarian irony, vape marfa unicorn. Glossier tattooed 8-bit, fixie waistcoat offal activated charcoal slow-carb marfa hell of pabst raclette post-ironic jianbing swag.',
        },
        {
            id: 4,
            name: 'bill anderson',
            job: 'the boss',
            image:
                'https://res.cloudinary.com/diqqf3eq2/image/upload/v1586883423/person-4_t9nxjt.jpg',
            text:
                'Edison bulb put a bird on it humblebrag, marfa pok pok heirloom fashion axe cray stumptown venmo actually seitan. VHS farm-to-table schlitz, edison bulb pop-up 3 wolf moon tote bag street art shabby chic. ',
        },
    ];

    const [index, SetIndex] = useState(0);
    const handleNext = () => {
        if (index < data.length-1) {
            SetIndex(index + 1);
        }
        console.log(index)
    }
    const handlePrev = () => {
        if (index > 0) {
            SetIndex(index - 1);
        }
        console.log(index)
    }

    const [randomIndex,SetrandomIndex]=useState(-1);
    const handleSuprise=()=>{
        const random=Math.floor(Math.random()*(data.length-1));
        SetrandomIndex(random);
    }

    return (
        <div>
            <div className="review-heading">
                <h1>Our Reviews</h1>
            </div>
            <div className="reviews">
                <Card config={data[index]} />
            </div>
            <div className="button">
                <button className="prev-btn" onClick={handlePrev}>Previous</button>
                <button className="next-btn" onClick={handleNext}>Next</button>
            </div>

            <div className='random'>
                <h2>Suprise Profile</h2>
                { randomIndex>=0 && randomIndex<data.length && <Card config={data[randomIndex]}/>}
                <button onClick={handleSuprise}>Suprise me!</button>
            </div>
        </div>
    )
}

export default App
