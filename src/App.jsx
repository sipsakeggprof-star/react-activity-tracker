import React, { useState } from 'react';
import calendar from './assets/calendar.png';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import './App.css';
import { format } from 'date-fns';


function App() {
  
  
  const [selectedDate,setSelectedDate] = useState(new Date().toDateString().split('T')[0]);
  const [date,setDate] = useState(new Date().toDateString().split('T')[0]);
  const [activity, setActivity] = useState("");
  const [activities, setActivities] = useState([]);
  const [showForm,setShowForm] = useState("");

  const changeDate = (days) => {
    setDate ((prev) =>{
      const nDate = new Date(prev);
      nDate.setDate(nDate.getDate() + days);
      return nDate;
    });
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
  };

  const saveActivity = () => {
    if(!activity.trim()) return;
    setActivities([
      ...activities,
      {id: Date.now(), text:activity, date:format(selectedDate,"MMM d, yyyy")}
    ]);
    setActivity("");
    showForm("False");
  };

  const deleteActivity = (id) => {
    setActivities(activities.filter((a) => a.id !== id));
  };

  const filteredActivities = activities.filter(
    (a) => a.date === format(selectedDate,"MMM d, yyyy")
  );
  

  return (
    <>
      <div style={{paddingLeft: '150px',paddingRight:'150px'}}>
        <div className='topBar'>
          <div className='Heading'>
            <h1><b>TIME</b>TABLE <i>planner</i></h1>
            <p>plan your day, own your time</p>
          </div>
          <div className = 'dateScroller' style={{marginTop:'10px'}}>
            <button onClick={() => changeDate(-1)} style={{border:'none'}}>⬅</button>
           
            <button onClick={() => changeDate(1)} style={{border:'none'}}>➡</button>
            
          </div>      

          <hr />
        </div>
        <div>
          <label htmlFor=""><img src={calendar} alt="" style={{width:'15px'}}/> <b>Calendar</b> </label>
          <br />
            <div className="datePicker">
              <DatePicker
                inline
                selected={selectedDate}
                onChange={handleDateChange}
                dateFormat={"MM/dd/yyy"}               
              />
              <hr />
            </div>
            
            <div className='itemsList'>
              <p>SCHEDULED DATES</p>

            </div>
              <p>{format(selectedDate,"EEEE")}</p>
              <p>{format(selectedDate,"MMM d, yyyy")}</p>

              <button className ='fillForm' onClick={() => setShowForm(true)}>+ Add Activity</button>

              {showForm &&(

                  <form action="">

                <p><b>Add Activity</b></p>
                <hr />

                <label >ACTIVITY TITLE *</label>
                <br />
                <input 
                  type="text" 
                  value = {activity}
                  onChange ={(e) => setActivity(e.target.value)}
                  placeholder='e.g. Morning Workout'
                />
                <div id='startTime'>
                  <label >START TIME</label>
                  <br />
                  <input type="time" />
                </div>
                <div id="endTime">
                  <label >END TIME</label> 
                  <br />
                  <input type="time" />
                </div>
                <label>NOTES <i>(OPTIONAL)</i></label>
                <br />
                <input 
                id= 'Notes'type="text"
                placeholder='Add any additional notes...' style={{width:'200px'}}/>
                <br />
                <br />
                <br />            
              <ul>
                {filteredActivities.map((a) => (
                <li key = {a.id}>
                  {a.text}{""}
                  <button onClick={() => deleteActivity(a.id)}>Delete</button>
                </li>
                ))}
              </ul>

              <div>
                <button className = 'ActivityBtn'onClick={saveActivity}>Save Activity</button>
                <button onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            
              </form>
              
              )}

              
        </div>

      </div>
    </>
  )
}

export default App
