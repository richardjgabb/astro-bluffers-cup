interface ResultsRowProps {
    position: string
    name: string
    points: string
}

const ResultsRow = ({ position, name, points}: ResultsRowProps) => {

    return (
        <tr class='border-b last:border-0 text-sm'>
            <td class='p-2'>{`${position}. ${name}`}</td>
            <td class='p-2'>{points}</td>
        </tr>
    )
}

export default ResultsRow