import type { MainTree } from '#shared/types/tree'

export default defineEventHandler(() => {
  return [
    // Duhamel
    // {
    //   id: '1',
    //   name: 'Patrice Duhamel',
    //   initials: 'AP',
    //   title: '1st Duke of Valenwood',
    //   years: '1842 – 1918',
    //   spouse: 'Nathalie Saint-Cricq',
    //   isHeir: false,
    //   children: [
    //     {
    //       id: '1-1',
    //       name: 'Benjamin Duhamel',
    //       initials: 'EP',
    //       title: '2nd Duke of Valenwood',
    //       years: '1870 – 1945',
    //       spouse: 'Duchess Clara Beaumont',
    //       isHeir: true,
    //       // children: [
    //       //   {
    //       //     id: '1-1-1',
    //       //     name: 'Henry Pendelton',
    //       //     initials: 'HP',
    //       //     title: '3rd Duke of Valenwood',
    //       //     years: '1902 – 1981',
    //       //     spouse: 'Lady Margaret Sterling',
    //       //     isHeir: true
    //       //   },
    //       //   {
    //       //     id: '1-1-2',
    //       //     name: 'Lady Victoria Pendelton',
    //       //     initials: 'VP',
    //       //     title: 'Countess of Ashbury',
    //       //     years: '1905 – 1990',
    //       //     spouse: 'Lord Julian Mercer'
    //       //   }
    //       // ]
    //     },
    //     // {
    //     //   id: '1-2',
    //     //   name: 'Lord Alistair Pendelton',
    //     //   initials: 'AP',
    //     //   title: 'Baron of Highgarden',
    //     //   years: '1874 – 1939',
    //     //   spouse: 'Hon. Beatrice Finch',
    //     //   children: [
    //     //     {
    //     //       id: '1-2-1',
    //     //       name: 'Sebastian Pendelton',
    //     //       initials: 'SP',
    //     //       title: '2nd Baron of Highgarden',
    //     //       years: '1908 – 1976'
    //     //     }
    //     //   ]
    //     // }
    //   ]
    // },
    // {
    //   id: '2',
    //   name: 'Alain Duhamel',
    //   initials: 'AP',
    //   title: '1st Duke of Valenwood',
    //   years: '1842 – 1918',
    //   spouse: '',
    //   isHeir: false,
    // }

    // Sarkozy

    {
      id: '1',
      name: 'Nicolas Sarkozy',
      initials: 'NS',
      title: 'President of France',
      years: '1955 – ',
      spouse: 'Carla Bruni',
      isHeir: false,
      children: [
        {
          id: '1-1',
          name: 'Jean Sarkozy',
          initials: 'JS',
          isHeir: false,
          title: 'Politician',
          years: '1986 – '
        }
      ]
    },
    {
      id: '2',
      name: 'Bernard Arnault',
      initials: 'BA',
      title: 'CEO of LVMH',
      years: '1949 – ',
      isHeir: false,
      children: [
        {
          id: '2-1',
          name: 'Delphine Arnault',
          initials: 'DA',
          isHeir: false,
          title: 'Executive at LVMH',
          years: '1975 – ',
          spouse: 'Xavier Niel'
        },
        {
          id: '2-2',
          name: 'Alexandre Arnault',
          initials: 'AA',
          isHeir: false,
          title: 'Executive at LVMH',
          years: '1992 – ',
          spouse: 'Géraldine Guyot'
        }
      ]
    },
    {
      id: '2',
      name: 'Martin Bouygues',
      initials: 'MB',
      title: 'CEO of Bouygues',
      years: '1950 –',
      isHeir: false,
      children: [
        {
          id: '2-1',
          name: 'Charlotte Bouygues',
          initials: 'CB',
          isHeir: true,
          spouse: 'Charles Guyot',
          children: []
        }
      ]
    }
  ] as MainTree[]
})
