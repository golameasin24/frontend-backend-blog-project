import { useLogoutQuery } from '@/redux/modules/auth/auth.api';
// import React from 'react';
import { useNavigate } from 'react-router';

function LogOUt() {

    const {data} = useLogoutQuery (undefined)
    const navigate = useNavigate ()

    if (data) {

        navigate ("/login")
    }

  return (
    <>
        
    </>
  );
}

export default LogOUt;
