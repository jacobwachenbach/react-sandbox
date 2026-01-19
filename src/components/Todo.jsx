export default function Todo(data) {
    const {id,note} = data
    return (
        <>
            <h2>{id}</h2>
            <h2>{note}</h2>
        </>
    )
}