export interface IResponce {
    data: IData[],
    errors: string[],
    statusCode: number
}

export interface IResponceDelete {
    data: boolean,
    errors: string[],
    statusCode: number
}

export interface IData {
    "id": number,
    "isCompleted": boolean,
    "images": IImage[],
    "name": string,
    "description": string
}

export interface IImage {
    "id": number,
    "imageName":string
}


export interface IResponcePost {
    data: number,
    errors: string[],
    statusCode: number
}

export interface IPut {
    id: number,
    Name: 'string',
    Description: "string"
}




export interface IPost {
    images: File[],
    Name: 'string',
    Description: "string"
}

export interface IResponceImage {
    
  type: string,
  title: string,
  status: number,
  errors:string[]
  traceId:string
}


export interface IPostImage {
    todoid : number,
    images: File[]
}