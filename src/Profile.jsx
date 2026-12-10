import React, { Component } from "react";

export default class Profile extends Component {
  constructor() {
    super();
    this.state = {
      count: 0,
    };
  }

  componentDidMount() {
    //Mounting
    console.log("Profile component mounted");
  }
  componentDidUpdate() {
    //Updating
    console.log("Component Mounted");
  }
  componentWillUnmount() {
    //UnMounting
    console.log("Unmounted the Profile Component");
  }

  render() {
    const handleIncrement = () => {
      this.setState({
        count: this.state.count + 1,
      });
    };
    return (
      <div>
        <h1>This is Profile Page</h1>
        <h1>Count: {this.state.count}</h1>
        <button onClick={handleIncrement}>Increment</button>
      </div>
    );
  }
}
