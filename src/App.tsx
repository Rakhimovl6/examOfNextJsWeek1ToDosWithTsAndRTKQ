import { useState } from 'react'
import './App.css'
import { useAddImgMutation, useAddTodoMutation, useCheckTodoMutation, useDeleteImageMutation, useDeleteTodoMutation, useEditTodoMutation, useGetTodoByIdQuery, useGetTodosQuery } from './api/toDosApi'
import type { IImage } from './api/apiTypes'
import { useForm } from 'react-hook-form'
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Description } from '@radix-ui/react-dialog'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Navigation, Pagination } from 'swiper/modules'

function App() {
  let [selectedTodoId, setSelectedTodoId] = useState<number | null>(null)

  const { data, isLoading } = useGetTodosQuery(null)
  const { data: dataById } = useGetTodoByIdQuery(selectedTodoId)
  const [deleteTodo] = useDeleteTodoMutation()
  const [deleteImage] = useDeleteImageMutation()
  const [checkTodo] = useCheckTodoMutation()
  const [addImg] = useAddImgMutation()
  const [addTodo] = useAddTodoMutation()
  const [editTodo] = useEditTodoMutation()
  console.log(dataById);

  const { register, handleSubmit, reset, setValue } = useForm<{ name: string; description: string; image: FileList }>()

  let [addImgModal, setAddImgModal] = useState<number | null>(null)

  const onAddImg = async (todoId: number, data: { image: FileList }) => {
    let formData = new FormData()
    formData.append('Images', data.image[0])

    await addImg({ todoId, newImg: formData })
    reset()
    setAddImgModal(null)
  }

  let [addModal, setAddModal] = useState(false)

  let onAddTodo = async (data: { name: string, description: string, image: FileList }) => {
    let formData = new FormData()
    formData.append("Name", data.name)
    formData.append("Description", data.description)
    for (let i = 0; i < data.image.length; i++) {
      formData.append("Images", data.image[i])
    }

    await addTodo(formData)
    reset()
    setAddModal(false)

  }

  let [editModal, setEditModal] = useState(false)
  let [currentTodo, setCurrentTodo] = useState<{ id: number, name: string, description: string } | null>(null)

  let onEditTodo = async (data: { name: string, description: string, image: FileList }) => {
    let updateTodo = {
      id: currentTodo.id,
      name: data.name,
      Description: data.description
    }
    await editTodo(updateTodo)
    setEditModal(false)
    setCurrentTodo(null)
    reset()
  }

  let [infoModal, setInfoModal] = useState(false)




  if (isLoading) {
    return <p className='text-[40px]'>Loading..</p>
  }

  return (
    <>
      <div className='max-w-[1300px] m-auto p-[30px_0]'>
        <div className='flex justify-between items-center'>
          <p className='text-[30px]'>To-Dos</p>
          <button onClick={() => setAddModal(true)} className='p-[8px_20px] text-white bg-blue-500 rounded-md'>Add To-Do</button>
        </div>
        <div className='grid grid-cols-3 gap-[20px] p-[20px_0]'>
          {data?.data.map((todo) => {
            return (
              <div className='border-1 w-[420px] p-[30px] rounded-md' key={todo.id}>
                {todo.images.map((image: IImage) => (
                  <div key={image.id}>
                    <img className='w-[200px] rounded-md h-[200px] m-auto' src={`https://to-dos-api.softclub.tj/images/${image.imageName}`} alt="" />
                    <button onClick={() => deleteImage(image.id)} className='relative bottom-52 left-67'><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="red" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                    </button>
                  </div>
                ))}
                <div className=''>
                  <p className='text-[23px]'>{todo.name}</p>
                  <p className='text-[18px] font-semibold'>{todo.description}</p>
                  <p style={todo.isCompleted ? { color: 'green' } : { color: 'red' }}>{todo.isCompleted ? 'Active' : 'InActive'}</p>
                </div>
                <div className='flex gap-[10px] pt-[30px] items-center'>
                  <button onClick={() => deleteTodo(todo.id)}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="red" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                    </svg>
                  </button>
                  <button onClick={() => checkTodo(todo.id)}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="green" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                    </svg>

                  </button>
                  <button onClick={() => {
                    setCurrentTodo({ id: todo.id, name: todo.name, description: todo.description })
                    setValue('name', todo.name)
                    setValue('description', todo.description)
                    setEditModal(true)
                  }}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="blue" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                    </svg>

                  </button>
                  <button onClick={() => {
                    setSelectedTodoId(todo.id)
                    setInfoModal(true)
                  }}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="orange" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
                    </svg>

                  </button>
                  <Dialog open={addImgModal == todo.id} onOpenChange={(open) => setAddImgModal(open ? todo.id : null)}>
                    <DialogTrigger asChild>
                      <Button variant="outline">Add Image</Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                      <DialogHeader>
                        <DialogTitle>Add Image</DialogTitle>
                      </DialogHeader>
                      <form onSubmit={handleSubmit((data) => onAddImg(todo.id, data))}>
                        <Input type="file" {...register('image')} className="mt-2" />
                        <Button type="submit" className="mt-4 w-full">
                          Upload
                        </Button>

                      </form>

                    </DialogContent>
                  </Dialog>



                </div>

              </div>

            )
          })}

          <Dialog open={addModal} onOpenChange={setAddModal} >
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add To-Do</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit(onAddTodo)}>
                <Input placeholder='Name' {...register('name')} />
                <Input placeholder='Description' {...register('description')} className="mt-2" />
                <Input type="file" {...register('image')} multiple className="mt-2" />
                <Button type="submit" className="mt-4 w-full">
                  Upload
                </Button>
              </form>
            </DialogContent>
          </Dialog>

          <Dialog open={editModal} onOpenChange={setEditModal} >
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Edit To-Do</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit(onEditTodo)}>
                <Input placeholder='Name' {...register('name')} />
                <Input placeholder='Description' {...register('description')} className="mt-2" />
                <Button type="submit" className="mt-4 w-full">
                  Upload
                </Button>
              </form>
            </DialogContent>
          </Dialog>

          <Dialog open={infoModal} onOpenChange={setInfoModal} >
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Info of To-Do</DialogTitle>
              </DialogHeader>
              {dataById?.data && (
                <div>
                  <div>
                    {dataById.data.images && dataById.data.images.length > 0 ? (
                      <Swiper
                        modules={[Navigation, Pagination]}
                        navigation
                        pagination={{ clickable: true }}
                        className="w-[150px] h-[150px] rounded-md"
                      >
                        {dataById.data.images.map((img) => (
                          <SwiperSlide key={img.id}>
                              <img
                                src={`https://to-dos-api.softclub.tj/images/${img.imageName}`}
                                className="w-full h-full rounded-md"
                              />

                          </SwiperSlide>
                        ))}
                      </Swiper>
                    ) : (
                      <p>No images broooooooooo</p>
                    )}
                  </div>
                  <p className='text-[17px] pt-[30px]'>Name: <span className='text-[20px]'>{dataById.data.name}</span></p>
                  <p className='text-[17px]'>Description: <span className='font-semibold'>{dataById.data.description}</span></p>
                  <p className='text-[17px]'>Status: <span style={dataById.data.isCompleted ? { color: 'green' } : { color: 'red' }} className='font-semibold'>{dataById.data.isCompleted ? 'Active' : "InActive"}</span></p>
                  <p className='text-[17px]'>Id: <span className='font-semibold'>{dataById.data.id}</span></p>
                  
                </div>
              )}
            </DialogContent>
          </Dialog>




        </div>
      </div>
    </>
  )
}

export default App
