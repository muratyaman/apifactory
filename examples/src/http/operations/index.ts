
import type { FastifyInstance } from 'fastify';

import register_updatePet from './updatePet.js';
import register_addPet from './addPet.js';
import register_findPetsByStatus from './findPetsByStatus.js';
import register_findPetsByTags from './findPetsByTags.js';
import register_getPetById from './getPetById.js';
import register_updatePetWithForm from './updatePetWithForm.js';
import register_deletePet from './deletePet.js';
import register_uploadFile from './uploadFile.js';
import register_getInventory from './getInventory.js';
import register_placeOrder from './placeOrder.js';
import register_getOrderById from './getOrderById.js';
import register_deleteOrder from './deleteOrder.js';
import register_createUser from './createUser.js';
import register_createUsersWithListInput from './createUsersWithListInput.js';
import register_loginUser from './loginUser.js';
import register_logoutUser from './logoutUser.js';
import register_getUserByName from './getUserByName.js';
import register_updateUser from './updateUser.js';
import register_deleteUser from './deleteUser.js';;

export default function registerOps(app: FastifyInstance) {
  register_updatePet(app);
  register_addPet(app);
  register_findPetsByStatus(app);
  register_findPetsByTags(app);
  register_getPetById(app);
  register_updatePetWithForm(app);
  register_deletePet(app);
  register_uploadFile(app);
  register_getInventory(app);
  register_placeOrder(app);
  register_getOrderById(app);
  register_deleteOrder(app);
  register_createUser(app);
  register_createUsersWithListInput(app);
  register_loginUser(app);
  register_logoutUser(app);
  register_getUserByName(app);
  register_updateUser(app);
  register_deleteUser(app);
}
