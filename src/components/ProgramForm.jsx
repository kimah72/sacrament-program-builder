import SpeakerItem from "./SpeakerItem";

function ProgramForm ({ program, speakers, onProgramChange, onAddSpeaker, onUpdateSpeaker, onRemoveSpeaker }) {
    return (
        <div className="card p-4">
            <h5 className="mb-4">Program Details</h5>

            <div className="mb-3">
                <label className="form-label">Ward Name</label>
                <input
                    type="text"
                    className="form-control"
                    value={program.wardName}
                    onChange={(e) => onProgramChange('wardName', e.target.value)}
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Date</label>
                <input
                    type="date"
                    className="form-control"
                    value={program.date}
                    onChange={(e) => onProgramChange('date', e.target.value)}
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Presiding</label>
                <input
                    type="text"
                    className="form-control"
                    value={program.presiding}
                    onChange={(e) => onProgramChange('presiding', e.target.value)}
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Conducting</label>
                <input
                    type="text"
                    className="form-control"
                    value={program.conducting}
                    onChange={(e) => onProgramChange('conducting', e.target.value)}
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Opening Hymn</label>
                <input
                    type="text"
                    className="form-control"
                    value={program.openingHymn}
                    onChange={(e) => onProgramChange('openingHymn', e.target.value)}
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Opening Prayer</label>
                <input
                    type="text"
                    className="form-control"
                    value={program.openingPrayer}
                    onChange={(e) => onProgramChange('openingPrayer', e.target.value)}
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Sacrament Hymn</label>
                <input
                    type="text"
                    className="form-control"
                    value={program.sacramentHymn}
                    onChange={(e) => onProgramChange('sacramentHymn', e.target.value)}
                />
            </div>

            <hr />

            <h5 className="mb-3">Speakers</h5>
            {speakers.map((speaker, index) => (
                <SpeakerItem
                    key={index}
                    speaker={speaker}
                    index={index}
                    onUpdate={onUpdateSpeaker}
                    onRemove={onRemoveSpeaker}
                />
            ))}
            <button className="btn btn-outline-primary btn-sm mb-3" 
            onClick={onAddSpeaker}
            >
                + Add Speaker
            </button>

            <hr />

            <div className="mb-3">
                <label className="form-label">Closing Hymn</label>
                <input
                    type="text"
                    className="form-control"
                    value={program.closingHymn}
                    onChange={(e) => onProgramChange('closingHymn', e.target.value)}
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Closing Prayer</label>
                <input
                    type="text"
                    className="form-control"
                    value={program.closingPrayer}
                    onChange={(e) => onProgramChange('closingPrayer', e.target.value)}
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Announcements</label>
                <textarea
                    className="form-control"
                    rows="3"
                    value={program.announcements}
                    onChange={(e) => onProgramChange('announcements', e.target.value)}
                ></textarea>
            </div>
        </div>
    );
}

export default ProgramForm;