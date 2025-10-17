import { createUserWithEmailAndPassword, sendEmailVerification } from 'firebase/auth';
import { auth } from '../firebase/firebase.init';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { Link } from 'react-router';
import { useState } from 'react';

const Register = () => {
    const [success, setSuccess] = useState(false)
    const [error, setError] = useState('')
    const [showPassword, setShowPassword] = useState(false)

    const handleRegister = (event) => {
        event.preventDefault();
        const email = event.target.email.value;
        const password = event.target.password.value;
        const terms = event.target.terms.checked
        console.log('subhjss', email, password, terms)

        const lengthPattern = /^.{6,}$/
        const casePattern = /^(?=.*[a-z])(?=.*[A-Z]).+$/

        if (!lengthPattern.test(password)) {
            console.log("Password didn't match")
            setError('Password must be 6 character or longer')
            return;
        }
        else if (!casePattern.test(password)) {
            console.log('Password must be one uppercase and one lowercase')
            return;
        }


        // Reset Error or success
        setError('')
        setSuccess(false)

        if (!terms) {
            setError('Please Accept Our Terms And Conditions')
            return;
        }

        createUserWithEmailAndPassword(auth, email, password)
            .then(result => {
                console.log(result.user)
                setSuccess(true)
                event.target.reset()

                // Send Email Verification

                sendEmailVerification(result.user)
                
                alert('Please login to your email and verify your email address')

            })
            .catch(error => {
                console.log('Error Happened', error)
                setError(error.message)
            })
    }

    const handleShowPassword = (event) => {
        event.preventDefault()
        setShowPassword(!showPassword)
    }

    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="text-center lg:text-left">
                </div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <h1 className="text-5xl font-bold mb-4">Register Now!</h1>
                        <form onSubmit={handleRegister}>
                            <fieldset className="fieldset">
                                <label className="label">Email</label>
                                <input type="email" name='email' className="input" placeholder="Email" />
                                <label className="label">Password</label>
                                <div className='relative'>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        name='password'
                                        className="input" placeholder="Password" />
                                    <button
                                        onClick={handleShowPassword}
                                        className="btn btn-xs absolute top-2 right-6">
                                        {showPassword ? <FaEyeSlash></FaEyeSlash> : <FaEye></FaEye>}
                                    </button>
                                </div>
                                <div>
                                    <label class="label">
                                        <input type="checkbox"
                                            name="terms"
                                            class="checkbox" />
                                        Accept Our Terms & Conditions
                                    </label>
                                </div>
                                <button className="btn btn-neutral mt-4">Register</button>
                            </fieldset>
                            {
                                success && <p className='text-green-500'>Account Create Succesfully</p>
                            }
                            {
                                error && <p className='text-red-500'>{error}</p>
                            }
                        </form>
                        <p>Already Have An Account? Please <Link className='text-blue-400 underline' to='/login'>  Login</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;