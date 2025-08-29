/**
 * Function to list or find ProductSpecification objects from the TMF936 Operate API.
 *
 * @param {Object} args - Arguments for the product specification request.
 * @param {string} [args.fields="string"] - Comma-separated properties to be provided in response.
 * @param {number} [args.offset=7470] - Requested index for start of resources to be provided in response.
 * @param {number} [args.limit=7470] - Requested number of resources to be provided in response.
 * @param {string} [args.before="string"] - An opaque string value representing the page results before the cursor value.
 * @param {string} [args.after="string"] - An opaque string value representing the page results after the cursor value.
 * @param {string} [args.sort="string"] - The default direction is Ascending order; use "-" to change the sort order direction.
 * @param {string} [args.filter="attachment[?(@size==300)]"] - Filter a collection using JSONPath.
 * @returns {Promise<Object>} - The result of the product specification request.
 */
const executeFunction = async ({ fields = 'string', offset = 7470, limit = 7470, before = 'string', after = 'string', sort = 'string', filter = 'attachment[?(@size==300)]' }) => {
  const apiRoot = 'https://0cef0830-20bb-430c-9723-ec6f3953af9a.mock.pstmn.io';
  const baseUrl = `${apiRoot}/openGatewayOperateAPIProductCatalog/v5`;
  const headers = {
    'Accept': 'application/json'
  };

  try {
    // Construct the URL with query parameters
    const url = new URL(`${baseUrl}/productSpecification`);
    url.searchParams.append('fields', fields);
    url.searchParams.append('offset', offset.toString());
    url.searchParams.append('limit', limit.toString());
    url.searchParams.append('before', before);
    url.searchParams.append('after', after);
    url.searchParams.append('sort', sort);
    url.searchParams.append('filter', filter);

    // Perform the fetch request
    const response = await fetch(url.toString(), {
      method: 'GET',
      headers
    });

    // Check if the response was successful
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData);
    }

    // Parse and return the response data
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching product specifications:', error);
    return { error: 'An error occurred while fetching product specifications.' };
  }
};

/**
 * Tool configuration for listing or finding ProductSpecification objects.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'list_product_specifications',
      description: 'List or find ProductSpecification objects from the TMF936 Operate API.',
      parameters: {
        type: 'object',
        properties: {
          fields: {
            type: 'string',
            description: 'Comma-separated properties to be provided in response.'
          },
          offset: {
            type: 'integer',
            description: 'Requested index for start of resources to be provided in response.'
          },
          limit: {
            type: 'integer',
            description: 'Requested number of resources to be provided in response.'
          },
          before: {
            type: 'string',
            description: 'An opaque string value representing the page results before the cursor value.'
          },
          after: {
            type: 'string',
            description: 'An opaque string value representing the page results after the cursor value.'
          },
          sort: {
            type: 'string',
            description: 'The default direction is Ascending order; use "-" to change the sort order direction.'
          },
          filter: {
            type: 'string',
            description: 'Filter a collection using JSONPath.'
          }
        },
        required: []
      }
    }
  }
};

export { apiTool };