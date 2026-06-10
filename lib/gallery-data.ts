export type Category =



  | 'Portrait'



  | 'Marvel/DC'



  | 'Realism Black and Gray'



  | 'Black and Gray'



  | 'Fine Line'







export interface Artwork {



  id: string



  src: string



  alt: string



  category: Category



  style: string



  placement: string



  session: string



}







export const categories: Category[] = [



  'Portrait',



  'Marvel/DC',



  'Realism Black and Gray',



  'Black and Gray',



  'Fine Line',



]







export const artworks: Artwork[] = [



  {



    id: 'portrait-1',



    src: '/portrait-1.png',



    alt: 'Black and gray realistic male portrait tattoo',



    category: 'Portrait',



    style: 'Black & Gray Portrait',



    placement: 'Inner Forearm',



    session: 'Single session — 8 hours',



  },



  {



    id: 'portrait-5',



    src: '/portrait-5.png',



    alt: 'Photorealistic portrait tattoo',



    category: 'Portrait',



    style: 'Photorealism Portrait',



    placement: 'Upper Arm',



    session: 'Single sessions — 8 hours',



  },
  {



    id: 'portrait-6',



    src: '/portrait-6.png',



    alt: 'Photorealistic portrait tattoo',



    category: 'Portrait',



    style: 'Photorealism Portrait',



    placement: 'Upper Arm',



    session: 'Single sessions — 6 hours',



  },
  {



    id: 'portrait-4',



    src: '/portrait-4.png',



    alt: 'Photorealistic portrait tattoo',



    category: 'Portrait',



    style: 'Photorealism Portrait',



    placement: 'Upper Arm',



    session: 'Single sessions — 6 hours',



  },
  {



    id: 'portrait-7',



    src: '/portrait-7.png',



    alt: 'Photorealistic portrait tattoo',



    category: 'Portrait',



    style: 'Photorealism Portrait',



    placement: 'Upper Arm',



    session: 'Single sessions — 6 hours',



  },
  {



    id: 'portrait-8',



    src: '/portrait-8.png',



    alt: 'Photorealistic portrait tattoo',



    category: 'Portrait',



    style: 'Photorealism Portrait',



    placement: 'Upper Arm',



    session: 'Single sessions — 6 hours',



  },
  {



    id: 'portrait-2',



    src: '/portrait-2.png',



    alt: 'Photorealistic portrait tattoo',



    category: 'Portrait',



    style: 'Photorealism Portrait',



    placement: 'Upper Arm',



    session: 'Single sessions — 6 hours',



  },
  {



    id: 'portrait-3',



    src: '/portrait-3.png',



    alt: 'Photorealistic portrait tattoo',



    category: 'Portrait',



    style: 'Photorealism Portrait',



    placement: 'Upper Arm',



    session: 'Single sessions — 6 hours',



  },
  {



    id: 'dc-7',



    src: '/dc-7.png',



    alt: 'Black and gray comic Hulk',



    category: 'Marvel/DC',



    style: 'Black & Gray Comic Realism',



    placement: 'Forearm',



    session: 'single sessions — 10 hours',



  },



  {



    id: 'dc-6',



    src: '/dc-6.png',



    alt: 'Black and gray Donkey Kong',



    category: 'Marvel/DC',



    style: 'Black & Gray Comic Donkey Kong',



    placement: 'Upper Arm',



    session: 'Two sessions — 12 hours',



  },
  {
    id: 'dc-1',
    src: '/dc-1.png',
    alt: 'Black and gray Marvel/DC tattoo',
    category: 'Marvel/DC',
    style: 'Black & Gray Comic Realism',
    placement: 'Forearm',
    session: 'Single session — 7 hours',
  },
  {
    id: 'dc-5',
    src: '/dc-5.png',
    alt: 'Black and gray Marvel/DC tattoo',
    category: 'Marvel/DC',
    style: 'Black & Gray Comic Realism',
    placement: 'Upper Arm',
    session: 'Two sessions — 12 hours',
  },
  {
    id: 'dc-9',
    src: '/dc-9.png',
    alt: 'Black and gray Marvel/DC tattoo',
    category: 'Marvel/DC',
    style: 'Black & Gray Comic Realism',
    placement: 'Outer Forearm',
    session: 'Single session — 8 hours',
  },
  {
    id: 'dc-10',
    src: '/dc-10.png',
    alt: 'Black and gray Marvel/DC tattoo',
    category: 'Marvel/DC',
    style: 'Black & Gray Comic Realism',
    placement: 'Calf',
    session: 'Two sessions — 10 hours',
  },
  {
    id: 'dc-8',
    src: '/dc-8.png',
    alt: 'Black and gray Marvel/DC tattoo',
    category: 'Marvel/DC',
    style: 'Black & Gray Comic Realism',
    placement: 'Inner Bicep',
    session: 'Single session — 6 hours',
  },
  {
    id: 'dc-3',
    src: '/dc-3.png',
    alt: 'Black and gray Marvel/DC tattoo',
    category: 'Marvel/DC',
    style: 'Black & Gray Comic Realism',
    placement: 'Upper Arm',
    session: 'Single session — 7 hours',
  },
  {
    id: 'dc-2',
    src: '/dc-2.png',
    alt: 'Black and gray Marvel/DC tattoo',
    category: 'Marvel/DC',
    style: 'Black & Gray Comic Realism',
    placement: 'Forearm',
    session: 'Single session — 8 hours',
  },
  {
    id: 'dc-4',
    src: '/dc-4.png',
    alt: 'Black and gray Marvel/DC tattoo',
    category: 'Marvel/DC',
    style: 'Black & Gray Comic Realism',
    placement: 'Outer Forearm',
    session: 'Single session — 6 hours',
  },




{



    id: 'bg-13',



    src: '/bg-13.png',



    alt: 'Black and gray Skull Pirate',



    category: 'Black and Gray',



    style: 'Black & Gray',



    placement: 'Forearm Sleeve Skull Pirate',



    session: 'Three sessions — 10 hours',



  },


  {



    id: 'bg-11',



    src: '/bg-11.png',



    alt: 'Black and gray Skull Woman',



    category: 'Black and Gray',



    style: 'Black & Gray',



    placement: 'Forearm Sleeve Skull Woman',



    session: 'Three sessions — 6 hours',



  },



  {



    id: 'bg-1',



    src: '/bg-1.png',



    alt: 'Black and gray woman with flower',



    category: 'Black and Gray',



    style: 'Black & Gray Female',



    placement: 'Upper Arm',



    session: 'Single session — 5 hours',



  },



  {



    id: 'bg-4',



    src: '/bg-4.png',



    alt: 'Black and gray Viking',



    category: 'Black and Gray',



    style: 'Black & Gray Viking',



    placement: 'Outer Forearm',



    session: 'Single session — 6 hours',



  },



  {



    id: 'bg-21',



    src: '/bg-21.png',



    alt: 'Black and gray E.T',



    category: 'Black and Gray',



    style: 'Black & Gray E.T',



    placement: 'Inner Bicep ',



    session: 'Single session — 7 hours',



  },



  {



    id: 'bg-20',



    src: '/bg-20.png',



    alt: 'Black and gray Spider',



    category: 'Black and Gray',



    style: 'Black & Gray Spider',



    placement: 'Outer Forearm ',



    session: 'Single session — 1 hours',



  },



  {



    id: 'bg-19',



    src: '/bg-19.png',



    alt: 'Black and gray men',



    category: 'Black and Gray',



    style: 'Black & Gray men',



    placement: 'Inner Bicep ',



    session: 'Single session — 3 hours',



  },



  {



    id: 'bg-14',



    src: '/bg-14.png',



    alt: 'Black and gray Pirate',



    category: 'Black and Gray',



    style: 'Black & Gray Pirate',



    placement: 'Full Inner Arm ',



    session: 'two session — 14 hours',



  },



  {



    id: 'bg-15',



    src: '/bg-15.png',



    alt: 'Black and gray Pirate',



    category: 'Black and Gray',



    style: 'Black & Gray Pirate',



    placement: 'Full Inner Arm ',



    session: 'Single session — 7 hours',



  },



  {



    id: 'bg-16',



    src: '/bg-16.png',



    alt: 'Black and gray Pirate',



    category: 'Black and Gray',



    style: 'Black & Gray Pirate',



    placement: 'Full Inner Arm ',



    session: 'Single session — 7 hours',



  },



  {



    id: 'bg-12',



    src: '/bg-12.png',



    alt: 'Black and gray Thor',



    category: 'Black and Gray',



    style: 'Black & Gray Thor',



    placement: 'Side of the Thigh ',



    session: 'two session — 12 hours',



  },



  {



    id: 'bg-9',



    src: '/bg-9.png',



    alt: 'Black and gray Mermaid',



    category: 'Black and Gray',



    style: 'Black & Gray Mermaid',



    placement: 'Side of the Thigh ',



    session: 'Single session — 12 hours',



  },



  {



    id: 'bg-8',



    src: '/bg-8.png',



    alt: 'Black and gray ',



    category: 'Black and Gray',



    style: 'Black & Gray ',



    placement: 'Full out Arm ',



    session: 'Three session — 18 hours',



  },



  {



    id: 'bg-6',



    src: '/bg-6.png',



    alt: 'Black and gray Flower',



    category: 'Black and Gray',



    style: 'Black & Gray Flower ',



    placement: 'Full out Arm ',



    session: 'Single session — 8 hours',



  },

  {



    id: 'bg-5',



    src: '/bg-5.png',



    alt: 'Black and gray Flower',



    category: 'Black and Gray',



    style: 'Black & Gray Flower ',



    placement: 'Full out Arm ',



    session: 'Single session — 8 hours',



  },


{



    id: 'bg-7',



    src: '/bg-7.png',



    alt: 'Black and gray Flower',



    category: 'Black and Gray',



    style: 'Black & Gray Flower ',



    placement: 'Full out Arm ',



    session: 'Single session — 8 hours',



  },
  {



    id: 'bg-22',



    src: '/bg-22.png',



    alt: 'Black and gray Flower',



    category: 'Black and Gray',



    style: 'Black & Gray Flower ',



    placement: 'Full out Arm ',



    session: 'Single session — 8 hours',



  },



  {
    id: 'realismo-1',
    src: '/realismo-1.png',
    alt: 'Black and gray realism tattoo',
    category: 'Realism Black and Gray',
    style: 'Black & Gray Realism',
    placement: 'Forearm',
    session: 'Single session — 6 hours',
  },
  {
    id: 'realismo-2',
    src: '/realismo-2.png',
    alt: 'Black and gray realism tattoo',
    category: 'Realism Black and Gray',
    style: 'Black & Gray Realism',
    placement: 'Upper Arm',
    session: 'Single session — 7 hours',
  },
  {
    id: 'realismo-3',
    src: '/realismo-3.png',
    alt: 'Black and gray realism tattoo',
    category: 'Realism Black and Gray',
    style: 'Black & Gray Realism',
    placement: 'Calf',
    session: 'Single session — 6 hours',
  },
  {
    id: 'realismo-4',
    src: '/realismo-4.png',
    alt: 'Black and gray realism tattoo',
    category: 'Realism Black and Gray',
    style: 'Black & Gray Realism',
    placement: 'Outer Forearm',
    session: 'Single session — 8 hours',
  },
  {
    id: 'realismo-5',
    src: '/realismo-5.png',
    alt: 'Black and gray realism tattoo',
    category: 'Realism Black and Gray',
    style: 'Black & Gray Realism',
    placement: 'Inner Bicep',
    session: 'Single session — 6 hours',
  },
  {
    id: 'realismo-6',
    src: '/realismo-6.png',
    alt: 'Black and gray realism tattoo',
    category: 'Realism Black and Gray',
    style: 'Black & Gray Realism',
    placement: 'Upper Arm',
    session: 'Two sessions — 12 hours',
  },
  {
    id: 'realismo-7',
    src: '/realismo-7.png',
    alt: 'Black and gray realism tattoo',
    category: 'Realism Black and Gray',
    style: 'Black & Gray Realism',
    placement: 'Forearm',
    session: 'Single session — 7 hours',
  },
  {
    id: 'realismo-8',
    src: '/realismo-8.png',
    alt: 'Black and gray realism tattoo',
    category: 'Realism Black and Gray',
    style: 'Black & Gray Realism',
    placement: 'Outer Forearm',
    session: 'Single session — 6 hours',
  },
  {
    id: 'realismo-9',
    src: '/realismo-9.png',
    alt: 'Black and gray realism tattoo',
    category: 'Realism Black and Gray',
    style: 'Black & Gray Realism',
    placement: 'Calf',
    session: 'Single session — 8 hours',
  },
  {
    id: 'realismo-10',
    src: '/realismo-10.png',
    alt: 'Black and gray realism tattoo',
    category: 'Realism Black and Gray',
    style: 'Black & Gray Realism',
    placement: 'Upper Arm',
    session: 'Single session — 7 hours',
  },
  {
    id: 'realismo-11',
    src: '/realismo-11.png',
    alt: 'Black and gray realism tattoo',
    category: 'Realism Black and Gray',
    style: 'Black & Gray Realism',
    placement: 'Inner Forearm',
    session: 'Single session — 6 hours',
  },
  {
    id: 'realismo-12',
    src: '/realismo-12.png',
    alt: 'Black and gray realism tattoo',
    category: 'Realism Black and Gray',
    style: 'Black & Gray Realism',
    placement: 'Outer Forearm',
    session: 'Single session — 8 hours',
  },
  {
    id: 'realismo-13',
    src: '/realismo-13.png',
    alt: 'Black and gray realism tattoo',
    category: 'Realism Black and Gray',
    style: 'Black & Gray Realism',
    placement: 'Upper Arm',
    session: 'Two sessions — 10 hours',
  },
  {
    id: 'realismo-14',
    src: '/realismo-14.png',
    alt: 'Black and gray realism tattoo',
    category: 'Realism Black and Gray',
    style: 'Black & Gray Realism',
    placement: 'Forearm',
    session: 'Single session — 7 hours',
  },
  {
    id: 'realismo-15',
    src: '/realismo-15.png',
    alt: 'Black and gray realism tattoo',
    category: 'Realism Black and Gray',
    style: 'Black & Gray Realism',
    placement: 'Inner Bicep',
    session: 'Single session — 6 hours',
  },
  {
    id: 'realismo-16',
    src: '/realismo-16.png',
    alt: 'Black and gray realism tattoo',
    category: 'Realism Black and Gray',
    style: 'Black & Gray Realism',
    placement: 'Calf',
    session: 'Single session — 8 hours',
  },
  {
    id: 'realismo-17',
    src: '/realismo-17.png',
    alt: 'Black and gray realism tattoo',
    category: 'Realism Black and Gray',
    style: 'Black & Gray Realism',
    placement: 'Upper Arm',
    session: 'Single session — 7 hours',
  },
  {
    id: 'realismo-18',
    src: '/realismo-18.png',
    alt: 'Black and gray realism tattoo',
    category: 'Realism Black and Gray',
    style: 'Black & Gray Realism',
    placement: 'Forearm',
    session: 'Single session — 6 hours',
  },
  {
    id: 'realismo-19',
    src: '/realismo-19.png',
    alt: 'Black and gray realism tattoo',
    category: 'Realism Black and Gray',
    style: 'Black & Gray Realism',
    placement: 'Outer Forearm',
    session: 'Single session — 8 hours',
  },






  {
    id: 'fineline-1',
    src: '/fineline-1.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Forearm',
    session: 'Single session — 2 hours',
  },
  {
    id: 'fineline-46',
    src: '/fineline-46.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Wrist',
    session: 'Single session — 1 hour',
  },
  {
    id: 'fineline-47',
    src: '/fineline-47.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Ankle',
    session: 'Single session — 2 hours',
  },
  {
    id: 'fineline-22',
    src: '/fineline-22.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Upper Arm',
    session: 'Single session — 3 hours',
  },
  {
    id: 'fineline-25',
    src: '/fineline-25.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Inner Bicep',
    session: 'Single session — 2 hours',
  },
  {
    id: 'fineline-3',
    src: '/fineline-3.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Forearm',
    session: 'Single session — 1.5 hours',
  },
  {
    id: 'fineline-4',
    src: '/fineline-4.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Ribs',
    session: 'Single session — 2 hours',
  },
  {
    id: 'fineline-5',
    src: '/fineline-5.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Collarbone',
    session: 'Single session — 1 hour',
  },
  {
    id: 'fineline-6',
    src: '/fineline-6.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Forearm',
    session: 'Single session — 2 hours',
  },
  {
    id: 'fineline-31',
    src: '/fineline-31.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Calf',
    session: 'Single session — 3 hours',
  },
  {
    id: 'fineline-35',
    src: '/fineline-35.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Thigh',
    session: 'Single session — 2.5 hours',
  },
  {
    id: 'fineline-34',
    src: '/fineline-34.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Upper Arm',
    session: 'Single session — 2 hours',
  },
  {
    id: 'fineline-33',
    src: '/fineline-33.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Inner Forearm',
    session: 'Single session — 1.5 hours',
  },
  {
    id: 'fineline-45',
    src: '/fineline-45.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Wrist',
    session: 'Single session — 1 hour',
  },
  {
    id: 'fineline-36',
    src: '/fineline-36.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Outer Forearm',
    session: 'Single session — 2 hours',
  },
  {
    id: 'fineline-38',
    src: '/fineline-38.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Shoulder',
    session: 'Single session — 3 hours',
  },
  {
    id: 'fineline-37',
    src: '/fineline-37.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Ankle',
    session: 'Single session — 1.5 hours',
  },
  {
    id: 'fineline-39',
    src: '/fineline-39.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Ribs',
    session: 'Single session — 2 hours',
  },
  {
    id: 'fineline-40',
    src: '/fineline-40.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Behind Ear',
    session: 'Single session — 1 hour',
  },
  {
    id: 'fineline-41',
    src: '/fineline-41.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Collarbone',
    session: 'Single session — 2 hours',
  },
  {
    id: 'fineline-42',
    src: '/fineline-42.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Inner Bicep',
    session: 'Single session — 1.5 hours',
  },
  {
    id: 'fineline-43',
    src: '/fineline-43.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Forearm',
    session: 'Single session — 2 hours',
  },
  {
    id: 'fineline-44',
    src: '/fineline-44.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Wrist',
    session: 'Single session — 1 hour',
  },
  {
    id: 'fineline-7',
    src: '/fineline-7.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Upper Arm',
    session: 'Single session — 2.5 hours',
  },
  {
    id: 'fineline-12',
    src: '/fineline-12.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Inner Forearm',
    session: 'Single session — 2 hours',
  },
  {
    id: 'fineline-13',
    src: '/fineline-13.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Calf',
    session: 'Single session — 3 hours',
  },
  {
    id: 'fineline-14',
    src: '/fineline-14.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Thigh',
    session: 'Single session — 2 hours',
  },
  {
    id: 'fineline-15',
    src: '/fineline-15.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Outer Forearm',
    session: 'Single session — 1.5 hours',
  },
  {
    id: 'fineline-16',
    src: '/fineline-16.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Shoulder',
    session: 'Single session — 2 hours',
  },
  {
    id: 'fineline-17',
    src: '/fineline-17.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Ribs',
    session: 'Single session — 2.5 hours',
  },
  {
    id: 'fineline-18',
    src: '/fineline-18.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Collarbone',
    session: 'Single session — 1 hour',
  },
  {
    id: 'fineline-19',
    src: '/fineline-19.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Inner Bicep',
    session: 'Single session — 2 hours',
  },
  {
    id: 'fineline-20',
    src: '/fineline-20.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Forearm',
    session: 'Single session — 1.5 hours',
  },
  {
    id: 'fineline-21',
    src: '/fineline-21.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Wrist',
    session: 'Single session — 1 hour',
  },
  {
    id: 'fineline-23',
    src: '/fineline-23.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Ankle',
    session: 'Single session — 2 hours',
  },
  {
    id: 'fineline-24',
    src: '/fineline-24.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Upper Arm',
    session: 'Single session — 2.5 hours',
  },
  {
    id: 'fineline-11',
    src: '/fineline-11.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Outer Forearm',
    session: 'Single session — 1.5 hours',
  },
  {
    id: 'fineline-10',
    src: '/fineline-10.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Collarbone',
    session: 'Single session — 1 hour',
  },
  {
    id: 'fineline-9',
    src: '/fineline-9.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Ribs',
    session: 'Single session — 2 hours',
  },
  {
    id: 'fineline-8',
    src: '/fineline-8.png',
    alt: 'Fine line tattoo',
    category: 'Fine Line',
    style: 'Fine Line',
    placement: 'Inner Forearm',
    session: 'Single session — 1.5 hours',
  },



]







export const WHATSAPP_NUMBER = '5564981619687'



export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(



  "Hello Renan, I'd like to book a consultation for a tattoo.",



)}`



export const INSTAGRAM_HANDLE = '@renan7gomes'



export const INSTAGRAM_URL = 'https://instagram.com/renan7gomes'



export const EMAIL = 'renan7tattoo@gmail.com'