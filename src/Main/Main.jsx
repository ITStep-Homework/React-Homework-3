import './Main.scss';
import { useState } from 'react';
import { initialStudents, initialTeachers, nullStudent, nullTeacher } from './data.js';
import PersonCard from './PersonCard.jsx';


function Main() {
    const [activeTab, setActiveTab] = useState('students');
    const [students, setStudents] = useState(initialStudents);
    const [teachers, setTeachers] = useState(initialTeachers);
    const [newStudent, setNewStudent] = useState(nullStudent);
    const [newTeacher, setNewTeacher] = useState(nullTeacher);

    function addStudent() {
        if (newStudent.name && newStudent.age && newStudent.course && newStudent.phone && newStudent.email) {
            setStudents([...students, {
                id: Date.now(),
                ...newStudent,
                age: parseInt(newStudent.age)
            }]);
            setNewStudent(nullStudent);
        }
    };

    function addTeacher() {
        if (newTeacher.name && newTeacher.age && newTeacher.subject && newTeacher.phone && newTeacher.email) {
            setTeachers([...teachers, {
                id: Date.now(),
                ...newTeacher,
                age: parseInt(newTeacher.age)
            }]);
            setNewTeacher(nullTeacher);
        }
    };

    function deleteStudent(id) {
        setStudents(students.filter(student => student.id !== id));
    };

    function deleteTeacher(id) {
        setTeachers(teachers.filter(teacher => teacher.id !== id));
    };

    return <>
        <main className="main">
            <div className="main__container">
                <div className="main__tabs">
                    <button 
                        className={`main__tab ${activeTab === 'students' ? 'tab--active' : ''}`}
                        onClick={() => setActiveTab('students')}
                    >
                        Студенты
                    </button>
                    <button 
                        className={`main__tab ${activeTab === 'teachers' ? 'tab--active' : ''}`}
                        onClick={() => setActiveTab('teachers')}
                    >
                        Учителя
                    </button>
                </div>

                {activeTab === 'students' && (
                    <div className="students">
                        <h2>Студенты</h2>
                        
                        <div className="main__form-add">
                            <h3>Добавить студента</h3>
                            <div className="main__form-row">
                                <input
                                    type="text"
                                    placeholder="ФИО"
                                    value={newStudent.name}
                                    onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
                                />
                                <input
                                    type="number"
                                    placeholder="Возраст"
                                    value={newStudent.age}
                                    onChange={(e) => setNewStudent({...newStudent, age: e.target.value})}
                                />
                                <input
                                    type="text"
                                    placeholder="Курс"
                                    value={newStudent.course}
                                    onChange={(e) => setNewStudent({...newStudent, course: e.target.value})}
                                />
                            </div>
                            <div className="main__form-row">
                                <input
                                    type="tel"
                                    placeholder="Телефон"
                                    value={newStudent.phone}
                                    onChange={(e) => setNewStudent({...newStudent, phone: e.target.value})}
                                />
                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={newStudent.email}
                                    onChange={(e) => setNewStudent({...newStudent, email: e.target.value})}
                                />
                                <button onClick={addStudent} className="main__btn-add">Добавить</button>
                            </div>
                        </div>

                        <div className="main__list">
                            {students.map(student => (
                                <PersonCard 
                                    key={student.id} 
                                    person={student} 
                                    onDelete={deleteStudent}
                                    type="student"
                                />
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'teachers' && (
                    <div className="teachers">
                        <h2>Учителя</h2>
                        
                        <div className="main__form-add">
                            <h3>Добавить учителя</h3>
                            <div className="main__form-row">
                                <input
                                    type="text"
                                    placeholder="ФИО"
                                    value={newTeacher.name}
                                    onChange={(e) => setNewTeacher({...newTeacher, name: e.target.value})}
                                />
                                <input
                                    type="number"
                                    placeholder="Возраст"
                                    value={newTeacher.age}
                                    onChange={(e) => setNewTeacher({...newTeacher, age: e.target.value})}
                                />
                                <input
                                    type="text"
                                    placeholder="Предмет"
                                    value={newTeacher.subject}
                                    onChange={(e) => setNewTeacher({...newTeacher, subject: e.target.value})}
                                />
                            </div>
                            <div className="main__form-row">
                                <input
                                    type="tel"
                                    placeholder="Телефон"
                                    value={newTeacher.phone}
                                    onChange={(e) => setNewTeacher({...newTeacher, phone: e.target.value})}
                                />
                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={newTeacher.email}
                                    onChange={(e) => setNewTeacher({...newTeacher, email: e.target.value})}
                                />
                                <button onClick={addTeacher} className="main__btn-add">Добавить</button>
                            </div>
                        </div>

                        <div className="main__list">
                            {teachers.map(teacher => (
                                <PersonCard 
                                    key={teacher.id} 
                                    person={teacher} 
                                    onDelete={deleteTeacher}
                                    type="teacher"
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </main>
    </>
}

export default Main; 