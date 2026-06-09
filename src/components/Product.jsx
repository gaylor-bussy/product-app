
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Product({theproduct}){
     return (
       
    <Card border="primary" style={{ width: '14rem' }}>
      <Card.Img variant="top" src={theproduct.images[0]} />
      <Card.Body>
        <Card.Title>{theproduct.title}</Card.Title>
        <Card.Text>
        {theproduct.description}
        </Card.Text>
         <Card.Text>
        {theproduct.price} $
        </Card.Text>
         <Card.Text>
        {theproduct.availabilityStatus} 
        </Card.Text>
        <Button  variant="primary">Buy Now</Button>
      </Card.Body>
    </Card>
   
  );


}

export default Product;