function ProgramPreview({ program, speakers}) {
    return (
        <div className="card p-4">
            <div className="text-center mb-4">
                <h2>{program.wardName || 'Ward Name'}</h2>
                <h5>Sacrament Meeting</h5>
                <p>{program.date || 'Date'}</p>
            </div>

            <hr />

            <p><strong>Presiding:</strong> {program.presiding || '—'}</p>
            <p><strong>Conducting:</strong> {program.conducting || '—'}</p>

            <hr />

            <p><strong>Opening Hymn:</strong> {program.openingHymn || '—'}</p>
            <p><strong>Opening Prayer:</strong> {program.openingPrayer || '—'}</p>
            
            <hr />

            <p><strong>Sacrament Hymn:</strong> {program.sacramentHymn || '—'}</p>

            <hr />

            <h6>Speakers</h6>
            {speakers.length === 0 ? (
                <p className="text-muted">No speakers added yet.</p>
            ) : (
                speakers.map((speaker, index) => (
                    <p key={index}>
                        <strong>{speaker.name || 'Name'}</strong> - {speaker.topic || 'Topic'}
                    </p>
                ))
            )}

            <hr />
            <p><strong>Closing Hymn:</strong> {program.closingHymn || '—'}</p>
            <p><strong>Closing Prayer:</strong> {program.closingPrayer || '—'}</p>

            {program.announcements && (
                <>
                    <hr />
                    <h6>Announcements</h6>
                    <p>{program.announcements}</p>
                </>
            )}
        </div>
    );
}

export default ProgramPreview;