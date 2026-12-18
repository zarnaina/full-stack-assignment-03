
function Badge({ priority }) {
    const colors = {
        low: "green",
        medium: "orange",
        high: "red"
    };

    return (
        <span
            style={{
                backgroundColor: colors[priority],
                color: "white",
                padding: "5px 12px",
                borderRadius: "15px"
            }}
        >
            {priority}
        </span>
    );
}

export default Badge;
