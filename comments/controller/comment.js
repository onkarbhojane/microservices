import { randomBytes } from 'crypto';
import { comments } from '../database/index.js';
export const createComment = (req, res) => {
    const id = randomBytes(4).toString('hex');
    const { content } = req.body;
    const snippetsId = req.params.snippetsId;

    const commentsArray = comments[snippetsId] || [];
    commentsArray.push({ id, content });
    comments[snippetsId] = commentsArray;

    res.status(201).json(commentsArray);
};

export const getComments = (req, res) => {
    res.status(200).json(comments); 
};

export const deleteComment = (req, res) => {
    const { id } = req.params;
    delete comments[id];
    res.status(204).send();
};