export interface Edition {
    id: string
    date: string
}

interface EditionProps {
    edition: Edition
}

const Edition = ({ edition }: EditionProps) => {

    return (
        <a href={'/edition/' + edition.id} ><h1>{edition.date}</h1></a>
    )
}

export default Edition