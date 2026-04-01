import { v4 as uuidv4 } from 'uuid';
import { Component } from 'react';

import './app.css';
import AppInfo from '../app-info/app-info';
import SearchPanel from '../search-panel/search-panel';
import AppFilter from '../app-filter/app-filter';
import EmployeesList from '../employers-list/employers-list';
import EmployersAddForm from '../employers-add-form/employers-add-form';

class App extends Component {
    constructor(props) {
        super(props)
        this.state = {
            data: [
                { name: 'John C.', salary: 800, increase: false, id: uuidv4() },
                { name: 'Alex M.', salary: 3000, increase: true, id: uuidv4() },
                { name: 'Carl W.', salary: 15000, increase: true, id: uuidv4() }
            ]
        }
    }

    deleteItem = (id) => {
        this.setState(({ data }) => {
            return {
                data: data.filter(item => item.id !== id)
            }
        })
    }

    addItem = (newEmployer) => {
        this.setState(({ data }) => {
            return {
                data: [...data, { ...newEmployer, increase: false, id: uuidv4() }]
            }
        })
    }

    render() {
        return (
            <div className="app">
                <AppInfo />
                <div className="search-panel">
                    <SearchPanel />
                    <AppFilter />
                </div>
                <EmployeesList
                    data={this.state.data}
                    onDelete={this.deleteItem} />
                <EmployersAddForm
                    onAdd={this.addItem}
                />
            </div>
        )
    }
}

export default App;