import express from 'express'
const route = express.Router();
// import RegistrationForm from '../../CRUD/src/User/RegistrationForm';
import { Registration,getUserData,userDeleteData,updateUserData } from '../controller/connection.js';

route.post('/registration',Registration);
route.get('/userdata',getUserData);
route.delete(`/userdeletedata/:id`,userDeleteData);
route.put(`/updatedata/:id`,updateUserData);

export default route