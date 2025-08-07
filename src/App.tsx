import { useState } from 'react';
import './App.css'
import { Input } from './components/Input';

interface Props{
  type:string,
  labelName:string
};

function App() {
  const [fields,setFields] = useState<Props[]>([]);
  const [type,setType] = useState<string>();
  const [fieldtype,setFieldType] = useState<string>();

  const getCards = () =>{

    const putIn = {type:type??'',labelName:fieldtype??''};
    setFields(prevFields => [...prevFields, putIn]);

  }

  return (
    <div className='m-8 grid grid-cols-2 gap-4'>
      <div className='border rounded p-4 flex flex-col gap-5'>
        <div className='text-3xl font-bold text-center'>
          Form Builder
          </div>

        <label><span className='text-lg font-semibold'>Select Field Type:</span><br/>
          <select value={type} onChange={(e)=>setType(e.target.value)} className='border rounded-lg p-2 w-full bg-gray-200'>
            <option>Choose text field</option>
            <option>text</option>
            <option>checkbox</option>
            <option>radio</option>
          </select>

        </label>
        <label><span className='text-lg font-semibold'>Enter Field Label:</span><br/>
        <input type="text" placeholder='Enter field label' className='border rounded-lg p-1 w-full' value={fieldtype} onChange={(e)=>setFieldType(e.target.value)}></input>
        </label>

        <button className='mt-2 bg-blue-500 border rounded-lg text-bold cursor-pointer hover:bg-blue-600 px-1 py-1.5'
        onClick={getCards}>
          Add field
          </button>
      </div>



        <div className='border rounded p-4 flex flex-col gap-5'>
          <div className='text-3xl font-bold text-center'>
          Form Preview
         </div>
          {fields.map((c)=>(
            <Input type={c.type} placeholder={c.labelName}/>
          ))}
        </div>
      </div>
  )
}

export default App
