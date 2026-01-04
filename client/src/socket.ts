import {io, Socket} from 'socket.io-client';

export const socket: Socket = io('http://localhost:3000', {
   transports: ['websocket', 'polling'],
  autoConnect: true,
  reconnection: true,
});

socket.on('connect', () => {
  console.log('Connected to server:', socket.id);
});

socket.on('connect_error', (error) => {
  console.error('Connection error:', error);
});

socket.on('translation', (data) => {
  console.log('Received translation:', data);
  // Handle the translated data here
});

socket.on('error', (error) => {
  console.error('Server error:', error);
});