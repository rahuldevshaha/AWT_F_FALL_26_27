interface StatBadgeProps {
    label: string,
    value: string | number
}

export default function StatBadge({ label, value }: StatBadgeProps) {

    return (
        <div className="myStatBadge">
            <span>{label}: {value}</span>
        </div>
    )
}