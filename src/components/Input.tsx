interface PropsType{
    type:string,
    placeholder:string,
}

export function Input(props:PropsType){

    return(
        <>
        {(props.type === 'checkbox' || props.type === 'radio') ?
         <label><span className='text-lg font-semibold'>{props.placeholder}</span><br/>
        <input type={props.type} placeholder={props.placeholder} className='border rounded-lg p-1'/>
        </label>
        :
        <label><span className='text-lg font-semibold'>{props.placeholder}</span><br/>
        <input type={props.type} placeholder={props.placeholder} className='border rounded-lg p-1 w-full'/>
        </label>
        }
        </>
    )
}