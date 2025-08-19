import { userInterface, userPagination } from "../types/user";

export const API_URL= 'http://localhost:3000'

export class UsersService {

  // GET all users
  static async getUsers(): Promise<userPagination> {
    const url = `${API_URL}/users?_page=5&limit=10`;

    try {
      const response = await fetch(url);
      return await response.json();
    } catch(error) {
      console.log('Error fetching users:', error);
      throw error;
    }
  }

  // GET a single user

  static async getUser(id: number): Promise<userInterface> {
    const url = `${API_URL}/users/${id}`;

    try {
      const response = await fetch(url);
      return await response.json();
    } catch(error) {
      console.error('Error fetching user id' + id, error);
      throw error;
    }
  }

  // POST create a new user
  static async createUser(userData: object): Promise<userInterface> {
    const url = `${API_URL}/users`;

    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(userData)
    };

    try {
      const response = await fetch(url, options)
      return await response.json();
    } catch(error) {
      console.error('Error creating user:' + error);
      throw error;
    }
  }

  // PUT update a user - replace some fields
  static async updateUser(id: number, userData: object): Promise<userInterface> {
    const url = `${API_URL}/users/${id}`;

    const options = {
      method: 'PATCH', 
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(userData)
    };

    try {
      const response = await fetch(url, options);
      return response.json();
    } catch(error) {
      console.log('Error updating user: ', error);
      throw error;
    }
  }

  // DELETE delete a user
  static async deleteUser(id: number): Promise<userInterface> {
    const url = `${API_URL}/users/${id}`;

    const options = {
      method: 'DELETE',
    };

    try {
      const response = await fetch(url, options);
      return response.json();
    } catch(error) {
      console.log('Unable to delete user;', error);
      throw error;
    }
  }
}


export function GET_USER() {
  return {
    url: `${API_URL}${'users'}`,
    options: {
      method: 'GET'
    }
  }
}

