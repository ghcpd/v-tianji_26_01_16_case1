import React, { Component } from 'react';
import { Route, Switch } from 'react-router-dom';
import { connect } from 'react-redux';
import Header from './components/Header/Header';
import Dashboard from './pages/Dashboard/Dashboard';
import TaskList from './pages/TaskList/TaskList';
import TaskDetail from './pages/TaskDetail/TaskDetail';
import ProjectSettings from './pages/ProjectSettings/ProjectSettings';
import { fetchUserProfile } from './store/actions/userActions';
import './App.css';

class App extends Component {
  componentDidMount() {
    this.props.fetchUserProfile();
  }

  render() {
    return (
      <div className="app">
        <Header />
        <main className="app-main">
          <Switch>
            <Route exact path="/" component={Dashboard} />
            <Route path="/tasks" component={TaskList} />
            <Route path="/task/:id" component={TaskDetail} />
            <Route path="/settings" component={ProjectSettings} />
          </Switch>
        </main>
      </div>
    );
  }
}

const mapDispatchToProps = {
  fetchUserProfile,
};

export default connect(null, mapDispatchToProps)(App);
