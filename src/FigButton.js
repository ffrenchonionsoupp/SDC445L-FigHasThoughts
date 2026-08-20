//Button functions for Fig Has Thoughts! App

export default function FigButton({ label, onClick }) {
    return <button onClick={onClick}>{label}</button>;
}