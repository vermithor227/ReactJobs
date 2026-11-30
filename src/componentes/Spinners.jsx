import { ClipLoader } from "react-spinners"

    const override = {
      display: "block",
      margin: "100px auto",
    };

const Spinners = ({ cargando }) => {
  return (
    <ClipLoader size={150} color={"#4338ca"} loading={cargando} cssOverride={override} />
  )
}

export default Spinners