import Project from '../models/Project.model.js';

export const getUserProjects = async (userId) => {
  const projects = await Project.find({ userId }).sort({ updatedAt: -1 });
  return projects;
};

export const getProjectById = async (projectId, userId) => {
  const project = await Project.findOne({ _id: projectId });
  if (!project) {
    const error = new Error('Project not found.');
    error.statusCode = 404;
    throw error;
  }
  
  // Allow if it's the user's project OR if the project is public
  if (project.userId.toString() !== userId.toString() && !project.isPublic) {
    const error = new Error('Not authorized to view this project.');
    error.statusCode = 403;
    throw error;
  }

  return project;
};

export const createProject = async (userId, title) => {
  const project = await Project.create({
    userId,
    title: title || 'Untitled Project',
    messages: [],
    generatedCode: '',
    versions: [],
  });
  return project;
};

export const updateProject = async (projectId, userId, updates) => {
  const project = await Project.findOne({ _id: projectId, userId });
  if (!project) {
    const error = new Error('Project not found.');
    error.statusCode = 404;
    throw error;
  }
   if (updates.title !== undefined) project.title = updates.title;
  if (updates.description !== undefined) project.description = updates.description;

  project.updatedAt = new Date();
  await project.save();
  return project;
};

export const deleteProject = async (projectId, userId) => {
  const project = await Project.findOneAndDelete({ _id: projectId, userId });
  if (!project) {
    const error = new Error('Project not found.');
    error.statusCode = 404;
    throw error;
  }
  return { message: 'Project deleted successfully.' };
};

export const getCommunityProjects = async () => {
  const projects = await Project.find({ isPublic: true })
    .select('title generatedCode authorName createdAt updatedAt')
    .sort({ updatedAt: -1 })
    .limit(50);
  return projects;
};

export const publishProject = async (projectId, userId, isPublic, authorName) => {
  const project = await Project.findOne({ _id: projectId, userId });
  if (!project) {
    const error = new Error('Project not found.');
    error.statusCode = 404;
    throw error;
  }
  project.isPublic = isPublic;
  if (authorName) project.authorName = authorName;
  await project.save();
  return project;
};