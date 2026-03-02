import { Component } from "react";

interface IEmp {
  fname: string;
  lname: string;
  isEdit?: boolean;
}

interface IProps {}
interface IState {
  emp: IEmp;
  emps: IEmp[];
  errors: {
    fname: string;
    lname: string;
  };
}

export default class InputFieldValidation extends Component<IProps, IState> {
  state: IState = {
    emp: { fname: "John", lname: "Doe" },
    emps: [
      { fname: "Alice", lname: "Smith" },
      { fname: "Bob", lname: "Johnson" },
    ],
    errors: {
      fname: "",
      lname: "",
    },
  };

  componentDidMount(): void {
    const helper = new XMLHttpRequest();
    helper.onreadystatechange = () => {
      if (helper.readyState === 4 && helper.status === 200) {
        console.log(helper.responseText);
        const data = JSON.parse(helper.responseText);
        data.users.forEach((user: any) => {
          const emp1 = { fname: user.firstName, lname: user.lastName };
          this.setState((prevState) => ({
            emps: [...prevState.emps, emp1],
          }));
        });
      }
    };
    helper.open("GET", "https://dummyjson.com/users");
    helper.send();
  }

  changeName = () => {
    this.setState({
      emp: { ...this.state.emp, fname: "Jane" },
      emps: [...this.state.emps, { fname: "David", lname: "Wilson" }],
    });
  };

  changeText = (event: any) => {
    this.setState({
      emp: { ...this.state.emp, [event.target.name]: event.target.value },
      errors: { ...this.state.errors, [event.target.name]: "" },
    });
  };

  addToEmployee = () => {
    const errors = {
      fname: !this.state.emp.fname.trim() ? "First name is required" : "",
      lname: !this.state.emp.lname.trim() ? "Last name is required" : "",
    };

    // If there are any errors, set them in state and return
    if (errors.fname || errors.lname) {
      this.setState({ errors });
      return;
    }

    // If validation passes, add employee and clear form
    this.setState({
      emps: [...this.state.emps, this.state.emp],
      emp: { fname: "", lname: "" },
      errors: { fname: "", lname: "" },
    });
  };

  removeRecord = (index: number) => {
    const newEmps = this.state.emps.filter((e, i) => i !== index);
    this.setState({ emps: newEmps });
  };

  enableEditForRecord = (index: number) => {
    const empToEdit = this.state.emps.map((e, i) =>
      i === index ? { ...e, isEdit: true } : { ...e, isEdit: false },
    );
    this.setState({ emps: empToEdit });
  };

  changeInput = (event: any, index: number) => {
    const updatedEmps = this.state.emps.map((e, i) =>
      i === index ? { ...e, [event.target.name]: event.target.value } : e,
    );
    this.setState({ emps: updatedEmps });
  };

  render() {
    return (
      <>
        <label>Fist Name : </label>
        <input
          type="text"
          value={this.state.emp.fname}
          name="fname"
          onChange={this.changeText}
        ></input>
        <br />
        {this.state.errors.fname && (
          <span style={{ color: "red", fontSize: "12px" }}>
            {this.state.errors.fname}
          </span>
        )}
        <br />
        <br />
        <label>Last Name : </label>
        <input
          type="text"
          value={this.state.emp.lname}
          name="lname"
          onChange={this.changeText}
        ></input>
        <br />
        {this.state.errors.lname && (
          <span style={{ color: "red", fontSize: "12px" }}>
            {this.state.errors.lname}
          </span>
        )}
        <br />
        <br />
        <button onClick={this.addToEmployee}> Add Employee</button>
        <h4>
          hi {this.state.emp.fname} {this.state.emp.lname}
        </h4>
        <h3>Employee list</h3>
        <table border={1} style={{ marginBottom: "10px" }}>
          <th style={{ fontWeight: "bold", padding: "5px" }}>FirstName</th>
          <th style={{ fontWeight: "bold", padding: "5px" }}>LastName</th>
          <th style={{ fontWeight: "bold", padding: "5px" }}>Remove</th>
          <th style={{ fontWeight: "bold", padding: "5px" }}>Edit</th>
          {this.state.emps.map((e, index) => (
            <tr key={index}>
              <td key={`fname-${index}`}>
                {e.isEdit ? (
                  <input
                    style={{ border: "1px solid blue" }}
                    type="text"
                    value={e.fname}
                    name="fname"
                    onChange={(event) => this.changeInput(event, index)}
                  ></input>
                ) : (
                  e.fname
                )}
              </td>
              <td key={`lname-${index}`}>
                {e.isEdit ? (
                  <input
                    style={{ border: "1px solid blue" }}
                    type="text"
                    value={e.lname}
                    name="lname"
                    onChange={(event) => this.changeInput(event, index)}
                  ></input>
                ) : (
                  e.lname
                )}
              </td>
              <td>
                <button onClick={() => this.removeRecord(index)}>Remove</button>
              </td>
              <td>
                <button onClick={() => this.enableEditForRecord(index)}>
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </table>
        <button onClick={this.changeName}>click to change name</button>
      </>
    );
  }
}
