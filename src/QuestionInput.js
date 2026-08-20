//this will be a placeholder for the text field placeholder (no logic yet)

export default function QuestionInput({ value, onChange }) {
    return (
        <input
            type="text"
            placeholder="Ask Fig a question..."
            value={value}
            onChange={onChange}
        />
    );
}