/**
 * @param {string} url 
 * @returns {Promise} 
 */
function fetchModel(url) {
  return new Promise((resolve, reject) => {
    fetch(url)
      .then((response) => {

        if (!response.ok) {
          reject(new Error(`Lỗi HTTP: ${response.status}`));
        }

        return response.json();
      })
      .then((data) => {

        resolve({ data: data }); 
      })
      .catch((error) => {

        reject(error);
      });
  });
}

export default fetchModel;