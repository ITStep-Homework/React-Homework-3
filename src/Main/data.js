const initialStudents = [
    {
        id: 1,
        name: 'Иванов Иван Иванович',
        age: 20,
        course: 'Веб-разработка',
        phone: '+7 (999) 123-45-67',
        email: 'ivan@example.com'
    },
    {
        id: 2,
        name: 'Петрова Мария Сергеевна',
        age: 19,
        course: 'Дизайн',
        phone: '+7 (999) 234-56-78',
        email: 'maria@example.com'
    },
    {
        id: 3,
        name: 'Сидоров Петр Александрович',
        age: 21,
        course: 'Программирование',
        phone: '+7 (999) 345-67-89',
        email: 'petr@example.com'
    }
]

const initialTeachers = [
    {
        id: 1,
        name: 'Козлов Андрей Викторович',
        age: 35,
        subject: 'JavaScript',
        phone: '+7 (999) 111-22-33',
        email: 'kozlov@example.com'
    },
    {
        id: 2,
        name: 'Николаева Елена Петровна',
        age: 42,
        subject: 'HTML/CSS',
        phone: '+7 (999) 444-55-66',
        email: 'nikolaeva@example.com'
    }
]

const nullStudent = {
    name: '',
    age: '',
    course: '',
    phone: '',
    email: ''
}

const nullTeacher = {
    name: '',
    age: '',
    subject: '',
    phone: '',
    email: ''
}


export { initialStudents, initialTeachers, nullStudent, nullTeacher };