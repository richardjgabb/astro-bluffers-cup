interface HeadersRowProps {
    columns: string[]
}

const HeadersRow = ({ columns }: HeadersRowProps) => {

    return (
        <thead>
            <tr class="font-bold border-b-2">
                {columns.map(column => <th class='p-1'>{column}</th>)}
            </tr>
        </thead>
    )
}

export default HeadersRow