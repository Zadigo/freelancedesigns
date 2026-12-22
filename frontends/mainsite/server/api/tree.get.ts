import type { MainTree } from '#shared/types/tree'

export default defineEventHandler(() => {
  return [
    {
      id: '1',
      name: 'Arthur Pendelton',
      initials: 'AP',
      title: '1st Duke of Valenwood',
      years: '1842 – 1918',
      spouse: 'Lady Eleanor Vance',
      isHeir: true,
      children: [
        {
          id: '1-1',
          name: 'Edward Pendelton',
          initials: 'EP',
          title: '2nd Duke of Valenwood',
          years: '1870 – 1945',
          spouse: 'Duchess Clara Beaumont',
          isHeir: true,
          children: [
            {
              id: '1-1-1',
              name: 'Henry Pendelton',
              initials: 'HP',
              title: '3rd Duke of Valenwood',
              years: '1902 – 1981',
              spouse: 'Lady Margaret Sterling',
              isHeir: true
            },
            {
              id: '1-1-2',
              name: 'Lady Victoria Pendelton',
              initials: 'VP',
              title: 'Countess of Ashbury',
              years: '1905 – 1990',
              spouse: 'Lord Julian Mercer'
            }
          ]
        },
        {
          id: '1-2',
          name: 'Lord Alistair Pendelton',
          initials: 'AP',
          title: 'Baron of Highgarden',
          years: '1874 – 1939',
          spouse: 'Hon. Beatrice Finch',
          children: [
            {
              id: '1-2-1',
              name: 'Sebastian Pendelton',
              initials: 'SP',
              title: '2nd Baron of Highgarden',
              years: '1908 – 1976'
            }
          ]
        }
      ]
    }
  ] as MainTree[]
})
