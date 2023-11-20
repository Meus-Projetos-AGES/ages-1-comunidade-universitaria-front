import { ILoginRequestDTO, ILoginResponseDTO } from '../../shared/ILogin'
import { IRefreshToken } from '../../shared/IRefreshToken'
import { ISignUpRequestDTO } from '../../shared/ISignUp'
import Api from '../api'

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL
const usersUrl = `${BASE_URL}/user`
const loginUrl = `${BASE_URL}/login`
const refreshTokenUrl = loginUrl + '/refresh'
const userTagsUrl = `${BASE_URL}/userTags`

export const fetchUsers = async () => {
  const response = await Api.get<ILoginRequestDTO[]>(usersUrl)
  return response.data
}

export const fetchUserById = async (id: string) => {
  const response = await Api.get<ILoginRequestDTO>(`${usersUrl}/${id}`)
  return response.data
}

export const deleteUser = async (id: string) => {
  const response = await Api.delete<void>(`${usersUrl}/${id}`)
  return response.data
}

export const postLogin = async (email: string, password: string) => {
  const response = await Api.post<ILoginResponseDTO>(loginUrl, {
    email,
    password,
  })
  return response.data
}

export const postUser = async (newUser: ISignUpRequestDTO) => {
  const user: Partial<ISignUpRequestDTO> = {
    ...newUser,
  }
  const response = await Api.post<ISignUpRequestDTO>(usersUrl, user)
  return response.data
}

export const putUserTags = async (userId: number, tagsId: number[]) => {
  const response = await Api.put<number[]>(`${userTagsUrl}/${userId}`, {
    tagsId,
  })
  return response.data
}

export const postRefreshToken = async () => {
  const response = await Api.post<IRefreshToken>(refreshTokenUrl)
  return response.data
}

export const getHome = async (userId: number) => {
  await new Promise((resolve) => setTimeout(resolve, 3000))
  return {
    sugestoes: [
      {
        eventId: 11,
        title: 'Cosplay POA',
        description:
          'Venha se juntar a nós onde a imaginação e a criatividade ganham vida! O Cosplay POA é um evento imperdível para todos os fãs da cultura geek.',
        date: '2023-12-03T23:33:02.712Z',
        address:
          'R. Prof. Cristiano Fischer, 1331 - Jardim do Salso, Porto Alegre - RS, 91410-000',
        spot: 'Clube Farrapos dos Oficiais da Brigada Militar',
        photoURL:
          'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%3Fid%3DOIP.MCJQ-dQHdUDKQzti5BwX2AHaE5%26pid%3DApi&f=1&ipt=616df4247358ea3bf8f7db6fb6ff586bd6e52ff66ee8c6d4fd19fc630a867f4b&ipo=images',
        tags: [
          {
            tagId: 3,
            label: 'Comida',
            createdAt: '2021-10-31T01:34:48.810Z',
            updatedAt: '2021-10-31T01:34:48.810Z',
          },
          {
            tagId: 6,
            label: 'Competição',
            createdAt: '2021-10-31T01:34:48.810Z',
            updatedAt: '2021-10-31T01:34:48.810Z',
          },
        ],
        creatorId: 4,
      },
      {
        eventId: 8,
        title: 'Interséries',
        description:
          'As famosas interséries de futebol da PUCRS acontecerão em 5 dias, se prepare para presenciar os melhores jogadores da PUCRS e torça para que seu curso alcance o tão desejado primeiro lugar.',
        date: '2023-11-23T23:33:02.712Z',
        address: 'Av. Ipiranga, 6681 - Partenon, Porto Alegre - RS, 90619-900',
        spot: 'Centro de esportes',
        photoURL:
          'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%3Fid%3DOIP.HhXcztvXIQXJisS_UmgvSgHaFH%26pid%3DApi&f=1&ipt=608e6b2e6fcef204259038948ab14b7fe1248402cc2654fac47fdf449096e21e&ipo=images',
        tags: [
          {
            tagId: 6,
            label: 'Competição',
            createdAt: '2021-10-31T01:34:48.810Z',
            updatedAt: '2021-10-31T01:34:48.810Z',
          },
          {
            tagId: 7,
            label: 'Jogos',
            createdAt: '2021-10-31T01:34:48.810Z',
            updatedAt: '2021-10-31T01:34:48.810Z',
          },
          {
            tagId: 10,
            label: 'Esportes',
            createdAt: '2021-10-31T01:34:48.810Z',
            updatedAt: '2021-10-31T01:34:48.810Z',
          },
        ],
        creatorId: 4,
      },
      {
        eventId: 16,
        title: 'Game Jam do 32',
        description:
          'Prepare-se para uma maratona de criatividade e desenvolvimento de jogos na "Game Jam Fusion", um evento épico que reúne mentes brilhantes da comunidade de desenvolvimento de jogos para colaborar, inovar e criar experiências únicas.',
        date: '2023-11-26T23:33:02.713Z',
        address: 'Av. Ipiranga, 6681 - Partenon, Porto Alegre - RS, 90619-900',
        spot: 'Prédio 32',
        photoURL:
          'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fdropsdejogos.uai.com.br%2Fwp-content%2Fuploads%2Fsites%2F10%2F2019%2F10%2Fgamejam-1.jpg&f=1&nofb=1&ipt=c7ab79384398c2607e20ee5d60dae6130859516b88ff9b52271859a2f2b164b4&ipo=images',
        tags: [
          {
            tagId: 6,
            label: 'Competição',
            createdAt: '2021-10-31T01:34:48.810Z',
            updatedAt: '2021-10-31T01:34:48.810Z',
          },
          {
            tagId: 7,
            label: 'Jogos',
            createdAt: '2021-10-31T01:34:48.810Z',
            updatedAt: '2021-10-31T01:34:48.810Z',
          },
        ],
        creatorId: 8,
      },
    ],
    emAlta: [
      {
        eventId: 16,
        title: 'Game Jam do 32',
        description:
          'Prepare-se para uma maratona de criatividade e desenvolvimento de jogos na "Game Jam Fusion", um evento épico que reúne mentes brilhantes da comunidade de desenvolvimento de jogos para colaborar, inovar e criar experiências únicas.',
        date: '2023-11-26T23:33:02.713Z',
        address: 'Av. Ipiranga, 6681 - Partenon, Porto Alegre - RS, 90619-900',
        spot: 'Prédio 32',
        photoURL:
          'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fdropsdejogos.uai.com.br%2Fwp-content%2Fuploads%2Fsites%2F10%2F2019%2F10%2Fgamejam-1.jpg&f=1&nofb=1&ipt=c7ab79384398c2607e20ee5d60dae6130859516b88ff9b52271859a2f2b164b4&ipo=images',
        tags: [
          {
            tagId: 6,
            label: 'Competição',
            createdAt: '2021-10-31T01:34:48.810Z',
            updatedAt: '2021-10-31T01:34:48.810Z',
          },
          {
            tagId: 7,
            label: 'Jogos',
            createdAt: '2021-10-31T01:34:48.810Z',
            updatedAt: '2021-10-31T01:34:48.810Z',
          },
        ],
        creatorId: 8,
      },
      {
        eventId: 2,
        title: 'Cervejada boa',
        description:
          'Para comemorar o fim das provas, os estudantes da PUCRS irão se reunir no Bar do Maza tomar uma boa cerveja e comemorar, ou tentar esquecer de suas notas.',
        date: '2023-12-18T23:33:02.711Z',
        address:
          'Av. Bento Gonçalves, 4169 - Partenon, Porto Alegre - RS, 90650-003',
        spot: 'Bar Maza',
        photoURL:
          'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.mm.bing.net%2Fth%3Fid%3DOIP.ntobn0A6ynCvxQu7xHHsaQHaFQ%26pid%3DApi&f=1&ipt=01e35c7a594da92183c930c8e670a6e834d053a072c6fa93ff1292f83535798b&ipo=images',
        tags: [
          {
            tagId: 4,
            label: 'Música',
            createdAt: '2021-10-31T01:34:48.810Z',
            updatedAt: '2021-10-31T01:34:48.810Z',
          },
          {
            tagId: 5,
            label: 'Festa',
            createdAt: '2021-10-31T01:34:48.810Z',
            updatedAt: '2021-10-31T01:34:48.810Z',
          },
        ],
        creatorId: 2,
        price: 15,
      },
      {
        eventId: 11,
        title: 'Cosplay POA',
        description:
          'Venha se juntar a nós onde a imaginação e a criatividade ganham vida! O Cosplay POA é um evento imperdível para todos os fãs da cultura geek.',
        date: '2023-12-03T23:33:02.712Z',
        address:
          'R. Prof. Cristiano Fischer, 1331 - Jardim do Salso, Porto Alegre - RS, 91410-000',
        spot: 'Clube Farrapos dos Oficiais da Brigada Militar',
        photoURL:
          'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%3Fid%3DOIP.MCJQ-dQHdUDKQzti5BwX2AHaE5%26pid%3DApi&f=1&ipt=616df4247358ea3bf8f7db6fb6ff586bd6e52ff66ee8c6d4fd19fc630a867f4b&ipo=images',
        tags: [
          {
            tagId: 3,
            label: 'Comida',
            createdAt: '2021-10-31T01:34:48.810Z',
            updatedAt: '2021-10-31T01:34:48.810Z',
          },
          {
            tagId: 6,
            label: 'Competição',
            createdAt: '2021-10-31T01:34:48.810Z',
            updatedAt: '2021-10-31T01:34:48.810Z',
          },
        ],
        creatorId: 4,
      },
    ],
    novos: [
      {
        eventId: 1,
        title: 'Sinuca do ATL',
        description:
          'A Atletica Raposas, dos cursos de Computação da PUCRS, está organizando um torneio de sinuca para os alunos da PUCRS. Ele irá ocorrer na ATL House. Premiaremos 1o, 2o e 3o lugares com 10 vales Xis Saladas no Silva, 3 Vales de Estacionamento, 1 MP4, respectivamente.',
        date: '2023-10-18T23:33:02.711Z',
        address: 'Av. Ipiranga, 6681 - Partenon, Porto Alegre - RS, 90619-900',
        spot: 'ATL HOUSE',
        photoURL:
          'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%3Fid%3DOIP.Y281t0FwdTV5Y8ChZ_hXMQHaE8%26pid%3DApi&f=1&ipt=60c989e87daec47dbf3349dde85fd8f9abf6cc03c5d20b6f90eb00e9613b792f&ipo=images',
        tags: [
          {
            tagId: 3,
            label: 'Comida',
            createdAt: '2021-10-31T01:34:48.810Z',
            updatedAt: '2021-10-31T01:34:48.810Z',
          },
          {
            tagId: 6,
            label: 'Competição',
            createdAt: '2021-10-31T01:34:48.810Z',
            updatedAt: '2021-10-31T01:34:48.810Z',
          },
        ],
        creatorId: 4,
      },
      {
        eventId: 15,
        title: 'Intensivo Pré-Vestibular',
        description:
          'Para aqueles que buscam alcançar o sucesso nos exames vestibulares, o evento "Preparação Total" oferecerá um intensivo pré-vestibular, projetado para maximizar o desempenho dos estudantes e proporcionar uma experiência educacional enriquecedora.',
        date: '2023-11-03T23:33:02.713Z',
        address: 'Av. Ipiranga, 6681 - Partenon, Porto Alegre - RS, 90619-900',
        spot: 'Prédio 50',
        photoURL:
          'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fd8rsosim10d20.cloudfront.net%2Fmedium_Untitled_1_eaaafb48e8.png&f=1&nofb=1&ipt=179b11f38bcdd187596cee1020cbcc6a7e0738c7178a9d86317e659b9070af4d&ipo=images',
        tags: [
          {
            tagId: 3,
            label: 'Comida',
            createdAt: '2021-10-31T01:34:48.810Z',
            updatedAt: '2021-10-31T01:34:48.810Z',
          },
          {
            tagId: 6,
            label: 'Competição',
            createdAt: '2021-10-31T01:34:48.810Z',
            updatedAt: '2021-10-31T01:34:48.810Z',
          },
        ],
        creatorId: 9,
      },
      {
        eventId: 12,
        title: 'Among Us: Intriga no Espaço Universitário',
        description:
          'O "Among Us: Intriga no Espaço Universitário" na PUCRS promete ser mais do que apenas uma competição; será um momento de diversão, aprendizado e integração. Prepare-se para descobrir quem são os impostores entre nós na emocionante atmosfera do campus PUCRS!',
        date: '2023-11-20T23:33:02.712Z',
        address: 'Av. Ipiranga, 6681 - Partenon, Porto Alegre - RS, 90619-900',
        spot: 'Prédio 32',
        photoURL:
          'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%3Fid%3DOIP.BvbgTpQehQuc5jbnh4DaagHaEK%26pid%3DApi&f=1&ipt=3410fef38144d50c58991410a3070b4baaaae4286cf9ead13f3975962f24d73d&ipo=images',
        tags: [
          {
            tagId: 3,
            label: 'Comida',
            createdAt: '2021-10-31T01:34:48.810Z',
            updatedAt: '2021-10-31T01:34:48.810Z',
          },
          {
            tagId: 6,
            label: 'Competição',
            createdAt: '2021-10-31T01:34:48.810Z',
            updatedAt: '2021-10-31T01:34:48.810Z',
          },
        ],
        creatorId: 4,
      },
    ],
  }
}
