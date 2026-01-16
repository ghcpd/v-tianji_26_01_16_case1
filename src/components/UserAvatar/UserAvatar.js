import React from 'react';
import styled from 'styled-components';

const AvatarContainer = styled.div`
  width: ${props => props.size || 40}px;
  height: ${props => props.size || 40}px;
  border-radius: 50%;
  background: ${props => props.bgColor || '#1976d2'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: ${props => (props.size || 40) * 0.4}px;
`;

function UserAvatar({ user, size }) {
  const initials = user?.name
    ? user.name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : '?';

  return <AvatarContainer size={size}>{initials}</AvatarContainer>;
}

export default UserAvatar;
