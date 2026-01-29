import React, { Component } from 'react';
import FlightList from './FlightList';
import FlightServiceRest from '../services/FlightServiceRest';
import search from '../assets/logo/magnifying-glass.png';

/**
 * 
 * This component searches flight based on source, destibnation and date
 * FlightServiceRest: Service for fetching flights
 */
class SearchFlight extends Component {
    constructor(props) {
        super(props);
        this.service = new FlightServiceRest();
        this.flag = false
        this.state = {
            source: "",
            destination: "",
            travelDate: undefined,
            searched: false
        }
    }

    componentDidMount() {
        this.setState({
            searched: false
        })
    }

    handleInput = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        this.setState({
            [name]: value
        })
    }

    /**
     * This method interact with service to fetch flights details
     */
    getFlightsList = (e) => {
        e.preventDefault();
        if (!e.target.closest("form").reportValidity()) {
            return;
        }


        this.setState({
            searched: false
        });

        const s = this.state.source;
        const d = this.state.destination;
        const t = this.state.travelDate;

        this.service.getFlightsForUser(s, d, t).then(data => {
            if (data && data.length > 0) {
                // Filter out flights that have already departed if searching for today
                const now = new Date();
                const todayStr = now.toISOString().split('T')[0];
                if (t === todayStr) {
                    const currentHours = now.getHours();
                    const currentMinutes = now.getMinutes();
                    const currentSeconds = now.getSeconds();
                    const currentTimeInSeconds = currentHours * 3600 + currentMinutes * 60 + currentSeconds;

                    data = data.filter(flight => {
                        const [fHours, fMinutes, fSeconds] = flight.takeoffTime.split(':').map(Number);
                        const flightTimeInSeconds = fHours * 3600 + fMinutes * 60 + fSeconds;
                        return flightTimeInSeconds > currentTimeInSeconds;
                    });
                }

                if (data.length > 0) {
                    this.setState({
                        flights: data,
                        searched: true
                    });
                } else {
                    alert('No more flights available for today!!');
                }
            }

            else {
                alert('No Flights Found!!')
            }
            // console.log(this.state.flights);
        }).catch(error => {
            console.error("Flight search error:", error);
            alert('No Flights Found!!');
        })
    }

    render() {
        const today = new Date().toISOString().split('T')[0];
        return (

            <div className="container-fluid p-4 m-3">
                <h2 style={styling.heading}>Search for flights</h2>
                <form className="form-inline">
                    <div className="input-group mb-2 mr-sm-2">
                        {/* <!-- Drop down for source --> */}
                        <select className="custom-select my-1 mr-sm-2" id="source" name="source" onClick={this.handleInput} required>
                            <option value="Chennai" onClick={this.handleInput}>Chennai</option>
                            <option value="Delhi" onClick={this.handleInput}>Delhi</option>
                            <option value="Mumbai" onClick={this.handleInput}>Mumbai</option>
                            <option value="Kolkata" onClick={this.handleInput}>Kolkata</option>
                            <option value="Goa" onClick={this.handleInput}>Goa</option>
                            <option value="Pune" onClick={this.handleInput}>Pune</option>
                            <option value="Jaipur" onClick={this.handleInput}>Jaipur</option>
                            <option value="Bangalore" onClick={this.handleInput}>Bangalore</option>
                            <option value="Cochin" onClick={this.handleInput}>Cochin</option>
                            <option value="Ahmadabad" onClick={this.handleInput}>Ahmadabad</option>
                        </select>
                    </div>
                    {/* <!-- Drop down for destination --> */}
                    <div className="input-group mb-2 mr-sm-2">
                        <select className="custom-select my-1 mr-sm-2" name="destination" onClick={this.handleInput} required>
                            <option value="Chennai" onClick={this.handleInput}>Chennai</option>
                            <option value="Delhi" onClick={this.handleInput}>Delhi</option>
                            <option value="Mumbai" onClick={this.handleInput}>Mumbai</option>
                            <option value="Kolkata" onClick={this.handleInput}>Kolkata</option>
                            <option value="Goa" onClick={this.handleInput}>Goa</option>
                            <option value="Pune" onClick={this.handleInput}>Pune</option>
                            <option value="Jaipur" onClick={this.handleInput}>Jaipur</option>
                            <option value="Bangalore" onClick={this.handleInput}>Bangalore</option>
                            <option value="Cochin" onClick={this.handleInput}>Cochin</option>
                            <option value="Ahmadabad" onClick={this.handleInput}>Ahmadabad</option>
                        </select>
                    </div>

                    <div className="input-group mb-2 mr-sm-2">
                        <input className="my-1 p-2 border border-darken-2 rounded" type="date" value={this.state.travelDate}
                            name="travelDate" min={today} onChange={this.handleInput} required />
                    </div>
                    <button type="submit" onClick={this.getFlightsList} className="btn mb-2 mr-sm-2" style={styling.icon}>
                        <img src={search} height="25" />
                    </button>
                </form>


                {this.state.searched && <FlightList flights={this.state.flights} />}

            </div>
        );
    }
}

let styling = {
    heading: {
        color: "#333333",
        fontFamily: "Verdana",
        marginBottom: 20
    },
    icon: {

    }
}

export default SearchFlight;