interface EditionsRowProps {
    href: string
    date: string
    venue: string
    champion: string
}

const EditionsRow = ({ href, date, venue, champion }: EditionsRowProps) => {
    return (
        <tr className="relative border-b last:border-0 text-sm hover:bg-dark-green cursor-pointer">
            <td className="static p-2 font-medium">
                <a
                    href={href}
                    className="before:content-[''] before:absolute before:inset-0"
                >
                    {date}
                </a>
            </td>
            <td className="static p-2">
                {venue}
            </td>
            <td className="static p-2">
                {champion}
            </td>
        </tr>
    )
}

export default EditionsRow