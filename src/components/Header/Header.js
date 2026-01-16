import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  background: #fff;
  border-bottom: 1px solid #e0e0e0;
  padding: 0 24px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Nav = styled.nav`
  display: flex;
  gap: 32px;
`;

const NavLink = styled(Link)`
  text-decoration: none;
  color: ${props => props.active ? '#1976d2' : '#666'};
  font-weight: ${props => props.active ? '600' : '400'};
  padding: 8px 0;
  border-bottom: ${props => props.active ? '2px solid #1976d2' : '2px solid transparent'};
  
  &:hover {
    color: #1976d2;
  }
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

function Header() {
  const location = useLocation();
  const user = useSelector(state => state.user.profile);

  return (
    <HeaderContainer>
      <Nav>
        <NavLink to="/" active={location.pathname === '/' ? 1 : 0}>
          Dashboard
        </NavLink>
        <NavLink to="/tasks" active={location.pathname.startsWith('/tasks') ? 1 : 0}>
          Tasks
        </NavLink>
        <NavLink to="/settings" active={location.pathname === '/settings' ? 1 : 0}>
          Settings
        </NavLink>
      </Nav>
      <UserInfo>
        {user && <span>{user.name}</span>}
      </UserInfo>
    </HeaderContainer>
  );
}

export default Header;
