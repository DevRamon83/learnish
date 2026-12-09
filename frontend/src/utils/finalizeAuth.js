const successHandler = (res, data, setError) => {
  const { dispatch, navigate, setUser, setAuth } = data;

  setError(null);
  dispatch(setUser(res));
  dispatch(setAuth("authenticated"));
  navigate(`/user/${res.type}/${res.id}`);
};

const finalizeAuth = (res, data, setError) => {
  const { strings } = data;

  if (!res || res?.error) {
    setError(strings[res.errorMessage]);
  } else {
    successHandler(res, data, setError);
  }
};

export default finalizeAuth;
