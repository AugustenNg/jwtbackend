require('dotenv').config();

const configCORS = (app) => {
    app.use ( function ( req, res, next ) {
            res.setHeader ( 'Access-Control-Allow-Origin', process.env.REACT_URL || 5173 );
            res.setHeader ( 'Access-Control-Allow-Headers', 'X-Requested-With, Content, Accept, Content-Type, Authorization' );
            res.setHeader ( 'Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS' );
            res.setHeader ( 'Access-Control-Allow-Credentials', true);
            next ();
        }
    );
}

export default configCORS;