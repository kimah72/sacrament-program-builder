function SpeakerItem ({ speaker, index, onUpdate, onRemove }) {
    return (
        <div className="input-group mb-2">
            <input
                type="text"
                className="form-control"
                placeholder={`Speaker ${index + 1} name`}
                value={speaker.name}
                onChange={(e) => onUpdate(index, 'name', e.target.value)}
            />
            <input
                type="text"
                className="form-control"
                placeholder="Topic"
                value={speaker.topic}
                onChange={(e) => onUpdate(index, 'topic', e.target.value)}
            />
            <button
                className="btn btn-outline-danger"
                onClick={() => onRemove(index)}
            >
                Remove
            </button>
        </div>
    );
}

export default SpeakerItem;