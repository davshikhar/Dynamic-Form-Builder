interface PropsType{
    type:string,
    placeholder:string,
}

export function Input(props:PropsType){

    return(
        <>
        {/* <form>
        <label>Username<br/>
            <input type={props.type} placeholder={props.placeholder} className={props.className}></input>
        </label>
        </form> */}
        <label><span className='text-lg font-semibold'>{props.placeholder}</span><br/>
        <input type={props.type} placeholder={props.placeholder} className='border rounded-lg p-1 w-full'/>
        </label>
        </>
    )
}