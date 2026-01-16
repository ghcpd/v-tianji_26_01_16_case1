import React, { Component } from 'react';
import { connect } from 'react-redux';
import './Notification.css';

class Notification extends Component {
  constructor(props) {
    super(props);
    this.state = {
      visible: false,
    };
  }

  componentDidUpdate(prevProps) {
    if (this.props.notification && this.props.notification !== prevProps.notification) {
      this.setState({ visible: true });
      setTimeout(() => {
        this.setState({ visible: false });
      }, 3000);
    }
  }

  render() {
    if (!this.state.visible || !this.props.notification) {
      return null;
    }

    return (
      <div className={`notification notification-${this.props.notification.type}`}>
        {this.props.notification.message}
      </div>
    );
  }
}

const mapStateToProps = (state) => ({
  notification: state.notification,
});

export default connect(mapStateToProps)(Notification);
