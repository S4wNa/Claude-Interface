import React from "react";
import { useAuth } from "../context/AuthContext";

function SignIn() {
  const { session } = useAuth();
  return <div>SignIn</div>;
}

export default SignIn;
