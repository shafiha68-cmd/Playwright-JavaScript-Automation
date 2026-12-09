import { faker } from '@faker-js/faker';

export function generateStudentData() {

    const studentData = {

        firstName: faker.person.firstName(),

        lastName: faker.person.lastName(),

        email: faker.internet.email({
            provider: 'example.com'
        }),

        mobile: faker.string.numeric({
            length: 10,
            allowLeadingZeros: false
        }),

        dateOfBirth: faker.date.birthdate({
            min: 18,
            max: 30,
            mode: 'age'
        }),

        gender: faker.helpers.arrayElement([
            'Male',
            'Female',
            'Other'
        ]),

        hobbies: faker.helpers.arrayElements([
            'Sports',
            'Reading',
            'Music'
        ], 2),

        subject: 'Maths',

        address: faker.location.streetAddress(),

        state: 'NCR',

        city: 'Delhi'
    };

    return studentData;
}