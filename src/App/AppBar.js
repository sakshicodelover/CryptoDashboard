import React from "react";
import { connect } from "react-redux";
import {css,styled} from "styled-components";
import { setPage } from "./actions/actions";

const Bar = styled.div`
display : grid;
 grid-template-columns : 180px auto 100px 100px;
 margin-bottom : 20px;
`

const Logo = styled.div`
  font-size : 1.25em;
`

const ControlButtonElem = styled.div`
  cursor : pointer;
   ${props => props.active && css`
      color : green;
      text-shadow : 0px 0px 60px green;
    `}
`

function ControlButtons({name, active, onClick}){
   return(
     <ControlButtonElem 
       active={active}
       onClick={() => {
         console.log('test click')
         onClick(name) // Use the onClick prop passed from parent
       }}
     >
        {name}
     </ControlButtonElem>
   )
}

function AppBar(props){
  const { setPage, dashboardState } = props;
  
  return(
     <Bar>
        <Logo>CryptoDashboard</Logo>
         <div></div>
        <ControlButtons 
          name={'Dashboard'} 
          active={dashboardState?.pageType === 'Dashboard'} // Use state to determine active
          onClick={setPage} // Pass the setPage action as onClick prop
        />
        <ControlButtons 
          name={'Settings'} 
          active={dashboardState?.pageType === 'Settings'} // Use state to determine active
          onClick={setPage} // Pass the setPage action as onClick prop
        />
     </Bar>
  )
}

const mapStateToProps = state => {
   const dashboardState = state.dashboardReducer;
   return { dashboardState }
};

export default connect(mapStateToProps, { setPage })(AppBar);