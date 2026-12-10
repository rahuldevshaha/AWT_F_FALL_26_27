
interface StatBadgeProps {
    label:  string,
    value: number | string
}

export default function StatBadge({ label, value }: StatBadgeProps) {



    return (
        <div className="myStatBadge">
            <span><b>{label}: </b>{value}</span> <br/>
        </div>
    )
}