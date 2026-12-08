import ClassComponent from "./components/ClassComponent";
import FunctionalComponent from "./components/FunctionalComponent.tsx";
import ArrowFunctionalComponent from "./components/ArrowFunctionalComponent.tsx";
import ArrowFunctionalComponentWithProps from "./components/ArrowFunctionalComponentWithProps.tsx";
import ArrowFunctionalComponentWithPropsType from "./components/ArrowFunctionalComponentWithPropsType.tsx";

function App() {

  return (
      <>
          <ClassComponent/>
          <FunctionalComponent/>
          <ArrowFunctionalComponent/>
          <ArrowFunctionalComponentWithProps title="I am an Arrow Functional Component with Props"/>
          <ArrowFunctionalComponentWithPropsType
              title="I am an Arrow Functional Component with Props"
              description="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Amet enim ex optio? Adipisci esse ipsum labore omnis placeat quas repellendus sunt veniam. Alias, animi aut doloremque ea est exercitationem ipsum iure laboriosam omnis reprehenderit similique soluta veniam voluptas? Eligendi fugiat iste laborum possimus repellendus! Aperiam earum neque perspiciatis repellat suscipit! Eligendi, harum, ipsam? Aperiam architecto at, autem blanditiis dolore ducimus est eum expedita harum inventore libero nostrum, quam quasi, quod ullam? Amet distinctio eligendi error eveniet excepturi, expedita fugit illum iure libero molestias mollitia nobis non nulla odio pariatur quas qui quia quisquam quod sit tempore ut vitae voluptate voluptatum?"
          />
      </>
  )
}
export default App