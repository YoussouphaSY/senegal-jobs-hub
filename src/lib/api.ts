import { jobs } from '../data/jobs';
import { companies } from '../data/companies';
import { users } from '../data/users';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getJobs = async () => {
  await delay(300);
  return jobs.map(job => {
    const company = companies.find(c => c.name === job.company);
    return {
      ...job,
      company: company || { name: job.company, logo: 'https://api.dicebear.com/8.x/logo/svg?seed=Default' },
    };
  });
};

export const getJobById = async (id: string) => {
  await delay(300);
  const job = jobs.find(j => j.id === id);
  if (!job) return null;

  const company = companies.find(c => c.name === job.company);
  return {
    ...job,
    company: company || { name: job.company, logo: 'https://api.dicebear.com/8.x/logo/svg?seed=Default' },
  };
};

export const getCompanies = async () => {
  await delay(300);
  return companies;
};

export const login = async (email, password) => {
    await delay(500);
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        const { password, ...userWithoutPassword } = user;
        return { success: true, user: userWithoutPassword };
    }
    return { success: false, message: 'Invalid credentials' };
};

export const signup = async (userData) => {
    await delay(500);
    const existingUser = users.find(u => u.email === userData.email);
    if (existingUser) {
        return { success: false, message: 'User already exists' };
    }
    const newUser = { id: `user-${Date.now()}`, ...userData };
    users.push(newUser);
    const { password, ...userWithoutPassword } = newUser;
    return { success: true, user: userWithoutPassword };
};

export const getUserProfile = async (userId) => {
    await delay(200);
    const user = users.find(u => u.id === userId);
    if (user) {
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }
    return null;
};