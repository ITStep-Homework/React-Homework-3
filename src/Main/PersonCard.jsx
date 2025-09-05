import "./PersonCard.scss";


function PersonCard({ person, onDelete, type }) {
    return <>
        <div className="main__card">
            <div className="main__card__info">
                <h4>{person.name}</h4>
                <p><strong>Возраст:</strong> {person.age}</p>
                <p><strong>{type === 'student' ? 'Курс:' : 'Предмет:'}</strong> {person.course || person.subject}</p>
                <p><strong>Телефон:</strong> {person.phone}</p>
                <p><strong>Email:</strong> {person.email}</p>
            </div>
            <button 
                onClick={() => onDelete(person.id)}
                className="main__btn-delete"
            >
                Удалить
            </button>
        </div>
    </>
}


export default PersonCard;