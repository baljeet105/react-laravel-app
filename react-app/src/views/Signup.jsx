import {Link} from "react-router-dom";
import {createRef, useState} from "react";
import axiosClient from "../axios-client.js";
import {useStateContext} from "../contexts/ContextProvider.jsx";

export default function Signup() {

    const nameRef = createRef();
    const emailRef = createRef  ();
    const passwordRef = createRef();
    const confirmPasswordRef = createRef();    

    const { setUser, setToken } = useStateContext();
    const {errors, setError} = useState(null);
    

    const onSubmit = (ev) => {
        ev.preventDefault();
        const payload = {
            name: nameRef.current.value,
            email: emailRef.current.value,
            password: passwordRef.current.value,
            password_confirmation: confirmPasswordRef.current.value
        }

        axiosClient.post('/signup', payload)
            .then(({data}) => {
                console.log(data);
                setToken(data.token);
                setUser(data.user);
            })
            .catch(err => {
                const response = err.response;  
                if(response && response.status === 422){
                    // console.log(response.data.errors);
                    setError(response.data.errors);
                }
            })
    }

    return(
        <div className="login-signup-form animated fadeInDown">
            <div className="form">
                <form onSubmit={onSubmit}>
                    <h1 className="title">SignUP</h1>
                    {errors && <div className="alert">
                        {Object.keys(errors).map(key => (
                            <p key={key}>{errors[key][0]}</p>
                        ))}
                    </div>}

                    <input ref={nameRef} type="text" placeholder="Name" />
                    <input ref={emailRef} type="email" placeholder="email" />
                    <input ref={passwordRef} type="password" placeholder="Password" />
                    <input ref={confirmPasswordRef} type="password" placeholder="Confirm Password" />
                    <button className="btn btn-block">Signup</button>
                    <p className="message">
                        Already registered? <Link to="/login">Login</Link>
                    </p>
                </form>
            </div>
        </div>
    )
}