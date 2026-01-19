export default function Todo(data) {
    const {id,note, onDelete} = data
    return (
        <>
            <h2>{id}</h2>
            <h2>{note}</h2>
            <button onClick={() => onDelete(id)}>Delete</button>
        </>
    )
}